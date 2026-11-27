#!/usr/bin/env python3
"""Import anime with Japanese native titles using AniList GraphQL only."""
from __future__ import annotations

import json
import os
import re
import time
from datetime import datetime, timezone
from urllib.parse import urlparse

import requests

API_URL = "https://graphql.anilist.co"
TARGET_COUNT = 10_000
MAX_PAGES_PER_FORMAT = 100
REQUEST_INTERVAL = 1.1
CANDIDATES_OUTPUT = "data/anime-candidates.json"
SITES_OUTPUT = "data/anime-sites.json"

FORMAT_QUOTAS = {
    "TV": 4_500,
    "MOVIE": 1_500,
    "OVA": 1_200,
    "ONA": 1_200,
    "SPECIAL": 1_000,
    "TV_SHORT": 600,
}

# Japanese kana are strong evidence that AniList's native title is Japanese.
# Kanji-only titles are accepted only for Japanese-origin anime, avoiding
# accidental inclusion of Chinese-only native titles.
JAPANESE_KANA = re.compile(r"[\u3040-\u309F\u30A0-\u30FF]")
CJK_IDEOGRAPHS = re.compile(r"[\u3400-\u4DBF\u4E00-\u9FFF]")

QUERY = """
query ($page: Int!, $formats: [MediaFormat!]) {
  Page(page: $page, perPage: 50) {
    pageInfo { hasNextPage }
    media(
      type: ANIME
      format_in: $formats
      isAdult: false
      sort: POPULARITY_DESC
    ) {
      id
      title { romaji english native }
      countryOfOrigin
      format
      status
      episodes
      seasonYear
      startDate { year month day }
      siteUrl
      coverImage { medium }
      externalLinks { url site type language notes }
    }
  }
}
"""

session = requests.Session()
session.headers.update({
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AnimeRandomDraw/1.0 (non-commercial project)",
})


def has_japanese_native_title(media: dict) -> bool:
    title = media.get("title") or {}
    native = title.get("native")
    if not isinstance(native, str) or not native.strip():
        return False
    if JAPANESE_KANA.search(native):
        return True
    return (
        media.get("countryOfOrigin") == "JP"
        and CJK_IDEOGRAPHS.search(native) is not None
    )


def request_page(page: int, media_format: str) -> dict:
    payload = {
        "query": QUERY,
        "variables": {"page": page, "formats": [media_format]},
    }
    last_error = None
    for attempt in range(5):
        try:
            response = session.post(API_URL, json=payload, timeout=40)
            if response.status_code == 429 or response.status_code >= 500:
                wait = min(60, 5 * (attempt + 1))
                print(f"AniList HTTP {response.status_code}; retry in {wait}s", flush=True)
                time.sleep(wait)
                continue
            response.raise_for_status()
            body = response.json()
            if body.get("errors"):
                raise RuntimeError(str(body["errors"]))
            return body["data"]["Page"]
        except Exception as exc:
            last_error = exc
            if attempt < 4:
                time.sleep(min(60, 5 * (attempt + 1)))
    raise RuntimeError(f"AniList request failed ({media_format}, page {page}): {last_error}")


def compact_link(link: dict) -> dict:
    return {
        key: link.get(key)
        for key in ("site", "url", "type", "language", "notes")
        if link.get(key) is not None
    }


def compact_media(media: dict) -> dict:
    title = media.get("title") or {}
    links = [
        compact_link(link)
        for link in (media.get("externalLinks") or [])
        if link.get("url")
    ]
    return {
        "id": media["id"],
        "title": title,
        "countryOfOrigin": media.get("countryOfOrigin"),
        "format": media.get("format"),
        "status": media.get("status"),
        "episodes": media.get("episodes"),
        "seasonYear": media.get("seasonYear"),
        "startDate": media.get("startDate"),
        "aniListUrl": media.get("siteUrl"),
        "coverImage": (media.get("coverImage") or {}).get("medium"),
        "externalLinks": links,
        "source": "AniList",
    }


def official_site_record(item: dict) -> dict | None:
    links = [
        link for link in item.get("externalLinks", [])
        if (link.get("type") or "").upper() == "OFFICIAL"
        and isinstance(link.get("url"), str)
        and urlparse(link["url"]).scheme in ("https", "http")
        and urlparse(link["url"]).netloc
    ]
    if not links:
        return None
    links.sort(
        key=lambda link: 0
        if (link.get("language") or "").lower() in ("japanese", "ja")
        else 1
    )
    title = item.get("title") or {}
    return {
        "id": item["id"],
        "title": title["native"],
        "url": links[0]["url"],
        "aniListUrl": item.get("aniListUrl"),
        "source": "AniList GraphQL API",
        "reviewStatus": "anilist_official",
    }


def write_json(path: str, data: dict) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, separators=(",", ":"))
        file.write("\n")


def main() -> None:
    candidates: dict[int, dict] = {}
    cursors: dict[str, dict] = {}
    last_request = 0.0

    def fetch_one(media_format: str) -> bool:
        nonlocal last_request
        state = cursors.setdefault(
            media_format, {"page": 1, "hasNext": True, "done": False}
        )
        if state["done"] or not state["hasNext"] or state["page"] > MAX_PAGES_PER_FORMAT:
            state["done"] = True
            return False

        delay = REQUEST_INTERVAL - (time.monotonic() - last_request)
        if delay > 0:
            time.sleep(delay)

        result = request_page(state["page"], media_format)
        last_request = time.monotonic()
        state["page"] += 1
        state["hasNext"] = bool(result["pageInfo"]["hasNextPage"])
        if not state["hasNext"] or state["page"] > MAX_PAGES_PER_FORMAT:
            state["done"] = True

        added = 0
        for media in result.get("media") or []:
            if has_japanese_native_title(media):
                media_id = media["id"]
                if media_id not in candidates:
                    candidates[media_id] = compact_media(media)
                    added += 1
        print(
            f"{media_format}: page {state['page'] - 1}; "
            f"Japanese-title anime {len(candidates)} (+{added})",
            flush=True,
        )
        return True

    for media_format, quota in FORMAT_QUOTAS.items():
        while sum(
            1 for item in candidates.values() if item["format"] == media_format
        ) < quota:
            if len(candidates) >= TARGET_COUNT or not fetch_one(media_format):
                break

    formats = list(FORMAT_QUOTAS)
    while len(candidates) < TARGET_COUNT:
        progressed = False
        for media_format in formats:
            if len(candidates) >= TARGET_COUNT:
                break
            if fetch_one(media_format):
                progressed = True
        if not progressed:
            break

    ordered = sorted(
        candidates.values(),
        key=lambda item: (
            -(item.get("seasonYear") or 0),
            item["format"] or "",
            item["id"],
        ),
    )[:TARGET_COUNT]

    official_sites = []
    seen_urls = set()
    for item in ordered:
        record = official_site_record(item)
        if not record:
            continue
        normalized = record["url"].rstrip("/").lower()
        if normalized in seen_urls:
            continue
        seen_urls.add(normalized)
        official_sites.append(record)

    generated_at = datetime.now(timezone.utc).isoformat()
    write_json(CANDIDATES_OUTPUT, {
        "generatedAt": generated_at,
        "source": "AniList GraphQL API",
        "titleLanguageRule": (
            "native title contains Japanese kana, or Japanese-origin anime "
            "with a kanji-only native title"
        ),
        "targetCount": TARGET_COUNT,
        "count": len(ordered),
        "reachedTarget": len(ordered) >= TARGET_COUNT,
        "formatQuotas": FORMAT_QUOTAS,
        "items": ordered,
    })
    write_json(SITES_OUTPUT, {
        "generatedAt": generated_at,
        "source": "AniList GraphQL API; externalLinks type OFFICIAL",
        "count": len(official_sites),
        "items": official_sites,
    })
    print(
        f"Saved {len(ordered)} Japanese-title anime candidates "
        f"and {len(official_sites)} official links.",
        flush=True,
    )


if __name__ == "__main__":
    main()
