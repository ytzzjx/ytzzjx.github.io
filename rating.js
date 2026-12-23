// 站点评分：访客给条目打 1-5 星，评分通过预填好的 GitHub Issue 提交，
// 由 .github/workflows/rating.yml 校验、去重后写入 ratings.json；页面读取这份静态 JSON 显示均分。
//
// 浏览器指纹（FingerprintJS OSS，首次点星时才加载）只用来做「每个浏览器每站最多 1 票」的软约束：
// 指纹本身可以伪造、清除，去重主要靠 GitHub 账号。写入 issue 的是 visitorId 与站名混合后的
// SHA-256，不同站点之间无法互相关联。
(() => {
  const REPO = "ytzzjx/ytzzjx.github.io";
  const ISSUE_URL = `https://github.com/${REPO}/issues/new`;
  const RATINGS_URL = "/ratings.json";
  const FINGERPRINT_SRC = "/vendor/fingerprintjs/fp.min.js";
  const HASH_SALT = "ytzzjx-rating-v1";
  const STORAGE_VISITOR = "site-rating:visitor";
  const STORAGE_VOTED_PREFIX = "site-rating:voted:";

  const strings = {
    "zh-CN": {
      average: (score, count) => `${score.toFixed(1)} 分 · ${count} 人评分`,
      none: "暂无评分",
      pickerLabel: (site) => `给「${site}」评分`,
      starLabel: (site, score) => `给「${site}」评 ${score} 星`,
      note: "评分会打开 GitHub Issue 提交，附带浏览器指纹哈希，只用于每站限评 1 次。",
      preparing: "正在准备浏览器指纹…",
      opened: "已在新标签打开 GitHub，登录后点 Create 提交，Action 处理完评分就会更新。",
      again: "已在新标签重新打开 GitHub；这个浏览器之前提交过该站评分，重复提交不会重复计票。",
      blocked: "新标签被浏览器拦截了，请允许弹窗后再点一次。",
      failed: "指纹生成失败，评分没有提交。",
    },
    en: {
      average: (score, count) => `${score.toFixed(1)} / 5 · ${count} ratings`,
      none: "No ratings yet",
      pickerLabel: (site) => `Rate ${site}`,
      starLabel: (site, score) => `Rate ${site} ${score} out of 5`,
      note: "Ratings are submitted through a GitHub issue with a browser fingerprint hash, used only to allow one rating per browser per site.",
      preparing: "Preparing browser fingerprint…",
      opened: "GitHub opened in a new tab. Sign in and press Create; the score updates after the Action processes it.",
      again: "GitHub reopened in a new tab. This browser has rated the site before, and repeat submissions do not count twice.",
      blocked: "The new tab was blocked. Allow pop-ups and try again.",
      failed: "Fingerprint failed, the rating was not submitted.",
    },
  };

  const currentLang = () => (document.documentElement.lang || "").toLowerCase().startsWith("en") ? "en" : "zh-CN";
  const text = () => strings[currentLang()];

  const escapeText = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[character]));

  const readStorage = (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const writeStorage = (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // 隐私模式下 localStorage 可能不可写，评分照常可用，只是无法记住本机已评。
    }
  };

  // ---------- 评分数据 ----------
  let ratings = { sites: {} };
  const ratingsReady = fetch(RATINGS_URL, { cache: "no-cache" })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (data && typeof data === "object" && data.sites && typeof data.sites === "object") ratings = data;
    })
    .catch(() => {
      // 静态 JSON 拉不到时退化成「暂无评分」，不挡提交。
    });

  const summaryFor = (site) => {
    const record = ratings.sites[site];
    const count = Number(record?.count) || 0;
    const total = Number(record?.total) || 0;
    if (!count) return { score: 0, count: 0 };
    return { score: total / count, count };
  };

  // ---------- 浏览器指纹 ----------
  let fingerprintPromise = null;

  const loadAgent = () => {
    if (window.FingerprintJS) return window.FingerprintJS.load();
    fingerprintPromise ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = FINGERPRINT_SRC;
      script.async = true;
      script.onload = () => (window.FingerprintJS ? resolve(window.FingerprintJS) : reject(new Error("FingerprintJS missing")));
      script.onerror = () => reject(new Error("FingerprintJS failed to load"));
      document.head.append(script);
    })
      .then((library) => library.load())
      .catch((error) => {
        fingerprintPromise = null;
        throw error;
      });
    return fingerprintPromise;
  };

  const visitorHash = async (site) => {
    let visitorId = readStorage(STORAGE_VISITOR);
    if (!visitorId) {
      const result = await (await loadAgent()).get();
      visitorId = result?.visitorId;
      if (!visitorId) throw new Error("missing visitorId");
      writeStorage(STORAGE_VISITOR, visitorId);
    }
    const bytes = new TextEncoder().encode(`${visitorId}|${site}|${HASH_SALT}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  };

  // ---------- 渲染 ----------
  const paint = (container, filled) => {
    const stars = container.querySelectorAll("[data-rating-score]");
    stars.forEach((star) => {
      const score = Number(star.dataset.ratingScore);
      star.classList.toggle("is-on", score <= filled);
    });
  };

  const hydrate = (container) => {
    const site = container.dataset.ratingSite;
    if (!site || container.dataset.hydrated === "1") return;
    container.dataset.hydrated = "1";

    const copy = text();
    const name = container.dataset.ratingName || site;
    const { score, count } = summaryFor(site);
    const summary = count ? copy.average(score, count) : copy.none;
    const stars = [1, 2, 3, 4, 5]
      .map((value) => `<button type="button" class="rating-star" data-rating-score="${value}" aria-label="${escapeText(copy.starLabel(name, value))}"><span aria-hidden="true">★</span></button>`)
      .join("");

    container.innerHTML = `
      <span class="rating-summary" data-rating-summary>${escapeText(summary)}</span>
      <span class="rating-picker" role="group" aria-label="${escapeText(copy.pickerLabel(name))}" title="${escapeText(copy.note)}">${stars}</span>
      <p class="rating-status" data-rating-status role="status"></p>
    `;
    container.hidden = false;

    const picker = container.querySelector(".rating-picker");
    picker.dataset.aggregate = String(Math.round(score));
    paint(container, Math.round(score));
  };

  const hydrateAll = () => {
    ratingsReady.then(() => {
      document.querySelectorAll("[data-rating-site]").forEach(hydrate);
    });
  };

  // ---------- 交互 ----------
  const setStatus = (container, message) => {
    const status = container.querySelector("[data-rating-status]");
    if (status) status.textContent = message;
  };

  const submit = async (button) => {
    const container = button.closest("[data-rating-site]");
    const site = container?.dataset.ratingSite;
    const score = Number(button.dataset.ratingScore);
    if (!container || !site || !Number.isInteger(score) || score < 1 || score > 5) return;

    const copy = text();
    const votedBefore = Boolean(readStorage(STORAGE_VOTED_PREFIX + site));

    setStatus(container, copy.preparing);
    // 先同步开标签页，避免等指纹算完再 window.open 被弹窗拦截。
    const opened = window.open("about:blank", "_blank");
    let hash;
    try {
      hash = await visitorHash(site);
    } catch (error) {
      opened?.close();
      setStatus(container, copy.failed);
      console.warn("[rating] 浏览器指纹生成失败", error);
      return;
    }

    const body = [
      `站点：${site}`,
      `评分：${score} / 5`,
      "",
      "<!-- rating:v1",
      `site: ${site}`,
      `score: ${score}`,
      `visitor: ${hash}`,
      "-->",
    ].join("\n");
    const query = new URLSearchParams({
      title: `[评分] ${site}: ${score}★`,
      body,
      labels: "rating",
    });
    const url = `${ISSUE_URL}?${query.toString()}`;

    if (!opened) {
      setStatus(container, copy.blocked);
      return;
    }
    try {
      opened.opener = null;
      opened.location.href = url;
    } catch {
      opened.location = url;
    }
    writeStorage(STORAGE_VOTED_PREFIX + site, String(score));
    setStatus(container, votedBefore ? copy.again : copy.opened);
  };

  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-rating-score]");
    if (!button) return;
    event.preventDefault();
    submit(button);
  });

  document.addEventListener("pointerover", (event) => {
    const button = event.target.closest?.("[data-rating-score]");
    const container = button?.closest("[data-rating-site]");
    if (container) paint(container, Number(button.dataset.ratingScore));
  });

  document.addEventListener("pointerout", (event) => {
    const button = event.target.closest?.("[data-rating-score]");
    const container = button?.closest("[data-rating-site]");
    const picker = container?.querySelector(".rating-picker");
    if (container && picker) paint(container, Number(picker.dataset.aggregate) || 0);
  });

  document.addEventListener("focusin", (event) => {
    const picker = event.target.closest?.(".rating-picker");
    const container = picker?.closest("[data-rating-site]");
    if (!container) return;
    const status = container.querySelector("[data-rating-status]");
    if (status && !status.textContent) status.textContent = text().note;
  });

  document.addEventListener("focusout", (event) => {
    const picker = event.target.closest?.(".rating-picker");
    const container = picker?.closest("[data-rating-site]");
    const status = container?.querySelector("[data-rating-status]");
    if (status && status.textContent === text().note) status.textContent = "";
  });

  document.addEventListener("DOMContentLoaded", hydrateAll);
  // app.js 每次 renderPage()（切语言、搜索、筛选、分区）都会重建卡片 DOM，重建后重新填充评分。
  document.addEventListener("directory:rendered", hydrateAll);
})();
