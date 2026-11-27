#!/usr/bin/env python3
"""Build a list of reachable anime official websites from Wikidata.

Wikidata P856 is a community-maintained official-website property. Reachability
checks cannot prove that a destination is genuinely operated by the rights
holder, so the generated records retain their Wikidata source identifiers.
"""
from __future__ import annotations

import concurrent.futures
import json
import os
import re
import time
from datetime import datetime, timezone
from urllib.parse import urlparse

import requests

ENDPOINT = "https://query.wikidata.org/sparql"
USER_AGENT = "AnimeRandomDraw/1.0 (GitHub Actions; public non-commercial project)"
PAGE_SIZE = 50
MAX_PAGES = 1
MAX_WORKERS = 32
TIMEOUT = 8
SPARQL_TIMEOUT = 45
SPARQL_RETRIES = 2
OUTPUT = "data/anime-sites.json"

# Anime-related Wikidata classes, queried directly to avoid expensive
# transitive subclass traversal.
ANIME_TYPES = """
  wd:Q1107
  wd:Q63952888
  wd:Q20650540
  wd:Q220898
  wd:Q1047299
  wd:Q11086742
  wd:Q117717390
  wd:Q117209498
  wd:Q117467240
  wd:Q113671041
  wd:Q113687694
  wd:Q29982285
"""

# Only records whose anime identity and destination page have been
# manually reviewed are published. Expand this set only after checking both.
APPROVED_QIDS = {
    "Q21236248",  # この男子、石化に悩んでます。
    "Q56350050",  # イナズマイレブン オリオンの刻印
    "Q140600982", # キャンディーカリエス
    "Q15733151",  # ジョバンニの島
    "Q110796553", # ヘアピンダブル
    "Q22129016",  # 旅街レイトショー
}

QUERY = """
SELECT DISTINCT ?item ?itemLabel ?website WHERE {
  VALUES ?type { %s }
  VALUES ?item {
    wd:Q21236248
    wd:Q56350050
    wd:Q140600982
    wd:Q15733151
    wd:Q110796553
    wd:Q22129016
  }
  ?item wdt:P31 ?type ;
        wdt:P856 ?website ;
        rdfs:label ?itemLabel .
  FILTER(LANG(?itemLabel) = "ja")
  FILTER(STRSTARTS(STR(?website), "https://") || STRSTARTS(STR(?website), "http://"))
  FILTER NOT EXISTS {
    ?item wdt:P136 ?genre .
    ?genre rdfs:label ?genreLabel .
    FILTER(LANG(?genreLabel) IN ("ja", "en"))
    FILTER(REGEX(LCASE(STR(?genreLabel)), "hentai|porn|erotic|adult|成人向け|アダルト|18禁"))
  }
}
ORDER BY ?item
LIMIT %d
OFFSET %d
"""
session = requests.Session()
session.headers.update({
    "User-Agent": USER_AGENT,
    "Accept": "application/sparql-results+json"
})


def query_page(offset: int) -> list[dict]:
    params = {"query": QUERY % (ANIME_TYPES, PAGE_SIZE, offset), "format": "json"}
    last_error = None
    for attempt in range(SPARQL_RETRIES):
        try:
            response = session.get(ENDPOINT, params=params, timeout=SPARQL_TIMEOUT)
            if response.status_code in (429, 500, 502, 503, 504):
                raise requests.HTTPError(f"SPARQL HTTP {response.status_code}")
            response.raise_for_status()
            return response.json()["results"]["bindings"]
        except Exception as exc:
            last_error = exc
            time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"Wikidata query failed at offset {offset}: {last_error}")


def clean_url(raw: str) -> str | None:
    raw = raw.strip()
    parsed = urlparse(raw)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        return None
    if parsed.username or parsed.password:
        return None
    return raw


def check_site(record: dict) -> dict | None:
    url = record["url"]
    headers = {"User-Agent": USER_AGENT}
    try:
        # HEAD is lightweight; some sites reject it, so retry with a small GET.
        response = requests.head(
            url, allow_redirects=True, timeout=TIMEOUT, headers=headers
        )
        if response.status_code in (403, 405, 501):
            response.close()
            response = requests.get(
                url, allow_redirects=True, timeout=TIMEOUT,
                headers={**headers, "Range": "bytes=0-1023"}, stream=True
            )
        status = response.status_code
        final_url = response.url
        response.close()
        if 200 <= status < 400:
            final = clean_url(final_url)
            if not final:
                return None
            record["url"] = final
            record["httpStatus"] = status
            record["reachable"] = True
            return record
    except requests.RequestException:
        return None
    return None


def main() -> None:
    candidates: dict[str, dict] = {}
    for page in range(MAX_PAGES):
        rows = query_page(page * PAGE_SIZE)
        if not rows:
            break
        for row in rows:
            item_uri = row["item"]["value"]
            qid = item_uri.rsplit("/", 1)[-1]
            title = row["itemLabel"]["value"].strip()
            url = clean_url(row["website"]["value"])
            if not qid or qid not in APPROVED_QIDS or not re.fullmatch(r"Q[0-9]+", qid) or not title or not url:
                continue
            candidates[qid] = {
                "id": qid,
                "title": title,
                "url": url,
                "source": "Wikidata",
                "sourceProperty": "P856",
                "reachable": False,
                "reviewStatus": "manually_verified"
            }
        print(f"Fetched page {page + 1}: {len(rows)} rows; unique candidates: {len(candidates)}", flush=True)
        if len(rows) < PAGE_SIZE:
            break
        time.sleep(3)

    print(f"Checking reachability for {len(candidates)} candidate websites...", flush=True)
    valid: list[dict] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
        futures = [pool.submit(check_site, item) for item in candidates.values()]
        for future in concurrent.futures.as_completed(futures):
            result = future.result()
            if result:
                valid.append(result)

    valid.sort(key=lambda item: (item["title"], item["id"]))
    # Avoid weighting a shared destination more heavily when multiple records
    # point to the same final URL.
    unique_valid: list[dict] = []
    seen_urls: set[str] = set()
    for item in valid:
        normalized_url = item["url"].rstrip("/")
        if normalized_url in seen_urls:
            continue
        seen_urls.add(normalized_url)
        unique_valid.append(item)
    valid = unique_valid
    output = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "Wikidata P856; anime title and destination manually checked",
        "count": len(valid),
        "items": valid
    }
    os.makedirs(os.path.dirname(OUTPUT), exist_ok=True)
    with open(OUTPUT, "w", encoding="utf-8") as file:
        json.dump(output, file, ensure_ascii=False, indent=2)
        file.write("\n")
    print(f"Saved {len(valid)} reachable website records to {OUTPUT}", flush=True)


if __name__ == "__main__":
    main()
