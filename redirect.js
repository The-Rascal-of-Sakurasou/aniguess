(() => {
  "use strict";

  const DATA_URL = "./data/anime-sites.json";
  const FALLBACK_MESSAGE = "現在、転送できる公式サイトを準備しています。時間をおいて再度アクセスしてください。";

  function chooseRandom(items) {
    if (!Array.isArray(items) || items.length === 0) return null;
    const range = 0x100000000;
    const limit = range - (range % items.length);
    const value = new Uint32Array(1);
    let random;
    do {
      crypto.getRandomValues(value);
      random = value[0];
    } while (random >= limit);
    return items[random % items.length];
  }

  function showUnavailable() {
    document.body.textContent = FALLBACK_MESSAGE;
  }

  async function redirect() {
    try {
      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) throw new Error("データを取得できませんでした");
      const data = await response.json();
      const items = (Array.isArray(data) ? data : data.items || [])
        .filter(item => item &&
          item.reviewStatus === "manually_verified" &&
          item.reachable === true &&
          typeof item.url === "string" &&
          /^https?:\/\//i.test(item.url));

      const selected = chooseRandom(items);
      if (!selected) {
        showUnavailable();
        return;
      }

      window.location.replace(selected.url);
    } catch (error) {
      showUnavailable();
    }
  }

  redirect();
})();
