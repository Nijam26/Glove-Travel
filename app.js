/* ============================================================
   ROAM — The Field Atlas
   Vanilla JS. A custom WebGL globe, country search, and a small
   itinerary planner. No build step required.
   ============================================================ */

(() => {
  "use strict";

  const DATA = window.ROAM_DATA;
  if (!DATA || !Array.isArray(DATA.countries)) {
    document.body.innerHTML = '<div class="noscript">The atlas data failed to load.</div>';
    return;
  }

  const I18N = window.ROAM_I18N;
  if (!I18N) {
    document.body.innerHTML = '<div class="noscript">The language pack failed to load.</div>';
    return;
  }

  const { countries, regions } = DATA;
  const byCode = new Map(countries.map((country) => [country.code, country]));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_KEY = "roam.field-atlas.trip.v1";
  const LANGUAGE_KEY = "roam.lang";
  const GUIDE_KEY = "roam.guide.seen.v1";
  const GEO_URLS = [
    "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_110m_admin_0_countries.geojson",
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson"
  ];
  const DEG = Math.PI / 180;

  const REGION_PALETTE = {
    Europe: [54, 82, 67],
    Asia: [92, 83, 52],
    Africa: [89, 75, 45],
    "North America": [55, 82, 76],
    "South America": [70, 89, 53],
    Oceania: [48, 82, 79],
    Antarctica: [67, 82, 85]
  };

  const FALLBACK_GLOBE_THEME = {
    oceanTop: [6, 21, 25],
    oceanMid: [11, 37, 43],
    oceanBottom: [5, 19, 24],
    oceanGlow: [39, 99, 91],
    land: [78, 107, 88],
    landPalette: {
      Europe: [54, 82, 67],
      Asia: [92, 83, 52],
      Africa: [89, 75, 45],
      "North America": [55, 82, 76],
      "South America": [70, 89, 53],
      Oceania: [48, 82, 79],
      Antarctica: [67, 82, 85]
    },
    border: [190, 226, 208],
    borderAlpha: 0.34,
    graticule: [158, 205, 187],
    graticuleAlpha: 0.075,
    selection: [255, 117, 73],
    hover: [166, 235, 204],
    marker: [210, 232, 215],
    markerAccent: [255, 117, 73],
    label: [241, 237, 226],
    atmosphere: [61, 168, 140],
    atmosphereAlt: [235, 122, 82],
    rim: [60, 129, 111],
    specular: [140, 204, 173]
  };

  const CURATED = {
    All: ["JP", "MA", "IS"],
    Europe: ["IS", "PT", "SI"],
    Asia: ["JP", "VN", "NP"],
    Africa: ["MA", "NA", "TZ"],
    "North America": ["MX", "CR", "CA"],
    "South America": ["PE", "BR", "AR"],
    Oceania: ["NZ", "AU", "FJ"]
  };

  const CODE_ALIASES = {
    GB: "UK Britain England Scotland Wales Northern Ireland",
    US: "USA America United States",
    AE: "UAE Emirates",
    CD: "DRC Democratic Republic Congo",
    CG: "Republic of the Congo",
    CI: "Ivory Coast",
    CZ: "Czech Republic",
    TR: "Turkiye Turkey",
    MM: "Burma",
    LA: "Laos Lao",
    SZ: "Swaziland",
    MK: "Macedonia",
    TL: "East Timor",
    CV: "Cape Verde",
    ST: "Sao Tome Principe",
    XK: "Kosovo",
    PS: "Palestine West Bank",
    VA: "Vatican Holy See",
    RU: "Russian Federation",
    KR: "Republic of Korea",
    KP: "DPRK"
  };

  const dom = {
    brandHome: document.getElementById("brandHome"),
    exploreNav: document.getElementById("exploreNav"),
    itineraryNav: document.getElementById("itineraryNav"),
    navTripCount: document.getElementById("navTripCount"),
    guideNav: document.getElementById("guideNav"),
    guidePrompt: document.getElementById("guidePrompt"),
    langSwitch: document.getElementById("langSwitch"),
    appearanceButton: document.getElementById("appearanceButton"),
    surpriseTop: document.getElementById("surpriseTop"),
    discoverView: document.getElementById("discoverView"),
    countryView: document.getElementById("countryView"),
    railScroll: document.getElementById("railScroll"),
    searchForm: document.getElementById("searchForm"),
    searchBox: document.getElementById("searchBox"),
    countrySearch: document.getElementById("countrySearch"),
    searchClear: document.getElementById("searchClear"),
    searchResults: document.getElementById("searchResults"),
    regionFilter: document.getElementById("regionFilter"),
    regionLabel: document.getElementById("regionLabel"),
    featuredList: document.getElementById("featuredList"),
    countryTotal: document.getElementById("countryTotal"),
    globeStage: document.getElementById("globeStage"),
    globeCanvas: document.getElementById("globeCanvas"),
    overlayCanvas: document.getElementById("overlayCanvas"),
    globeLoader: document.getElementById("globeLoader"),
    globeTooltip: document.getElementById("globeTooltip"),
    tooltipCode: document.getElementById("tooltipCode"),
    tooltipName: document.getElementById("tooltipName"),
    tooltipRegion: document.getElementById("tooltipRegion"),
    coordReadout: document.getElementById("coordReadout"),
    stageRegion: document.getElementById("stageRegion"),
    stageNudge: document.getElementById("stageNudge"),
    toggleSpin: document.getElementById("toggleSpin"),
    spinLabel: document.getElementById("spinLabel"),
    zoomOut: document.getElementById("zoomOut"),
    zoomIn: document.getElementById("zoomIn"),
    resetView: document.getElementById("resetView"),
    routePill: document.getElementById("routePill"),
    routePillText: document.getElementById("routePillText"),
    tripDrawer: document.getElementById("tripDrawer"),
    closeDrawer: document.getElementById("closeDrawer"),
    tripEmpty: document.getElementById("tripEmpty"),
    tripContent: document.getElementById("tripContent"),
    emptyFindButton: document.getElementById("emptyFindButton"),
    tripStopCount: document.getElementById("tripStopCount"),
    tripNightCount: document.getElementById("tripNightCount"),
    tripStopsLabel: document.getElementById("tripStopsLabel"),
    tripNightsLabel: document.getElementById("tripNightsLabel"),
    tripDistance: document.getElementById("tripDistance"),
    tripBudget: document.getElementById("tripBudget"),
    routeLine: document.getElementById("routeLine"),
    tripList: document.getElementById("tripList"),
    sortRoute: document.getElementById("sortRoute"),
    buildTrip: document.getElementById("buildTrip"),
    buildTripLabel: document.getElementById("buildTripLabel"),
    itineraryOutput: document.getElementById("itineraryOutput"),
    clearTrip: document.getElementById("clearTrip"),
    mobileDock: document.getElementById("mobileDock"),
    dockExplore: document.getElementById("dockExplore"),
    dockItinerary: document.getElementById("dockItinerary"),
    dockAppearance: document.getElementById("dockAppearance"),
    dockGuide: document.getElementById("dockGuide"),
    dockTripCount: document.getElementById("dockTripCount"),
    guideModal: document.getElementById("guideModal"),
    closeGuide: document.getElementById("closeGuide"),
    guideStart: document.getElementById("guideStart"),
    appearanceModal: document.getElementById("appearanceModal"),
    closeAppearance: document.getElementById("closeAppearance"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText")
  };

  const initialLanguage = I18N.detectInitialLanguage();
  I18N.setLanguage(initialLanguage);

  const state = {
    lang: initialLanguage,
    region: "All",
    selected: null,
    trip: loadTrip(),
    searchResults: [],
    searchActive: -1,
    autoRotate: !prefersReducedMotion,
    stageHovered: false,
    drawerOpen: false,
    guideOpen: false,
    appearanceOpen: false,
    lastFocus: null,
    guideLastFocus: null,
    appearanceLastFocus: null,
    stageNudgeTimer: 0
  };

  const globe = {
    ready: false,
    select() {},
    focus() {},
    cancelFocus() {},
    reset() {},
    setSpin() {}
  };

  let toastTimer = 0;

  /* ---------- generic helpers ---------- */

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function t(key, params = {}) {
    return I18N.t(key, params);
  }

  function localCountryName(country) {
    return I18N.countryName(country);
  }

  function localRegionName(regionName) {
    return I18N.regionName(regionName);
  }

  function isBangla() {
    return state.lang === "bn";
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function normalizeName(value) {
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " and ")
      .replace(/[.'’]/g, "")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
      .trim()
      .toLowerCase();
  }

  function coordinateLabel(lat, lon) {
    const latHemisphere = lat >= 0 ? "N" : "S";
    const lonHemisphere = lon >= 0 ? "E" : "W";
    return `${Math.abs(lat).toFixed(1)}° ${latHemisphere}  ·  ${Math.abs(lon).toFixed(1)}° ${lonHemisphere}`;
  }

  function money(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(value);
  }

  function compactNumber(value) {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  }

  function compactMoney(value) {
    if (value >= 10000) return `$${(value / 1000).toFixed(1)}k`;
    return money(value);
  }

  function compactDistance(value) {
    if (value >= 10000) return `${(value / 1000).toFixed(1)}k`;
    return compactNumber(Math.round(value));
  }

  function pad(value, size = 2) {
    return String(value).padStart(size, "0");
  }

  function haversine(a, b) {
    const radius = 6371;
    const toRad = (degrees) => degrees * DEG;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 2 * radius * Math.asin(Math.sqrt(h));
  }

  function tripDistance(entries) {
    let total = 0;
    for (let index = 1; index < entries.length; index += 1) {
      total += haversine(entries[index - 1], entries[index]);
    }
    return total;
  }

  function tripEntries() {
    return state.trip
      .map((item) => {
        const country = byCode.get(item.code);
        return country ? { ...country, nights: item.nights } : null;
      })
      .filter(Boolean);
  }

  function getRegionLabel(regionName) {
    const region = regions.find((entry) => entry.name === regionName);
    return region ? region.label : regionName;
  }

  function costTier(cost) {
    return I18N.priceTier(cost);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    dom.toast.hidden = true;
    dom.toastText.textContent = message;
    void dom.toast.offsetWidth;
    dom.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 3400);
  }

  /* ---------- persistence ---------- */

  function loadTrip() {
    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(stored)) return [];
      const seen = new Set();
      return stored
        .map((item) => ({
          code: String(item && item.code || "").toUpperCase(),
          nights: clamp(Number.parseInt(item && item.nights, 10) || 3, 1, 21)
        }))
        .filter((item) => {
          if (!byCode.has(item.code) || seen.has(item.code)) return false;
          seen.add(item.code);
          return true;
        });
    } catch (error) {
      return [];
    }
  }

  function saveTrip() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trip));
    } catch (error) {
      /* file:// storage can be unavailable in some browsers; the planner still works in-session. */
    }
  }

  /* ---------- auto-spin UI ---------- */

  function setAutoRotate(value) {
    state.autoRotate = Boolean(value);
    if (!dom.toggleSpin) return;
    dom.toggleSpin.setAttribute("aria-pressed", String(state.autoRotate));
    dom.spinLabel.textContent = t(state.autoRotate ? "stage.auto" : "stage.paused");
    dom.toggleSpin.title = t("stage.toggleSpin");
  }

  function setActiveNav(view) {
    const itineraryActive = view === "itinerary";
    dom.itineraryNav.classList.toggle("is-active", itineraryActive);
    dom.exploreNav.classList.toggle("is-active", !itineraryActive);
    dom.dockItinerary.classList.toggle("is-active", itineraryActive);
    dom.dockExplore.classList.toggle("is-active", !itineraryActive);
    if (dom.dockAppearance) {
      dom.dockAppearance.classList.remove("is-active");
      dom.dockAppearance.removeAttribute("aria-current");
    }
    if (dom.appearanceButton) dom.appearanceButton.classList.remove("is-active");

    if (itineraryActive) {
      dom.itineraryNav.setAttribute("aria-current", "page");
      dom.dockItinerary.setAttribute("aria-current", "page");
      dom.exploreNav.removeAttribute("aria-current");
      dom.dockExplore.removeAttribute("aria-current");
    } else {
      dom.exploreNav.setAttribute("aria-current", "page");
      dom.dockExplore.setAttribute("aria-current", "page");
      dom.itineraryNav.removeAttribute("aria-current");
      dom.dockItinerary.removeAttribute("aria-current");
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.setAttribute("title", t(element.dataset.i18nTitle));
    });
  }

  function updateLanguageControls() {
    Array.from(document.querySelectorAll("[data-lang]")).forEach((button) => {
      const active = button.dataset.lang === state.lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    dom.langSwitch.setAttribute("aria-label", t("lang.aria"));
  }

  function applyLanguage(language, options = {}) {
    state.lang = language === "bn" ? "bn" : "en";
    I18N.setLanguage(state.lang);
    try {
      window.localStorage.setItem(LANGUAGE_KEY, state.lang);
    } catch (error) {
      /* ignore */
    }

    applyStaticTranslations();
    updateLanguageControls();
    if (window.ROAM_THEME && window.ROAM_THEME.refreshLabels) {
      window.ROAM_THEME.refreshLabels();
    }
    renderFilters();
    renderFeatured();
    renderTrip();
    setAutoRotate(state.autoRotate);
    dom.stageRegion.textContent = localRegionName(state.region).toUpperCase();
    dom.regionLabel.textContent = localRegionName(state.region);
    dom.globeTooltip.hidden = true;
    hideSearchResults();

    if (state.selected) {
      renderCountry(state.selected);
      if (dom.countrySearch.value.trim()) {
        dom.countrySearch.value = localCountryName(state.selected);
      }
      document.title = `${localCountryName(state.selected)} — ROAM`;
    } else {
      document.title = `ROAM — ${t("brand.sub")}`;
    }

    if (options.initial) {
      setActiveNav("explore");
    }
  }

  /* ---------- left rail: filters + curated cards ---------- */

  function renderFilters() {
    dom.regionFilter.innerHTML = regions
      .map((region) => {
        const count = region.name === "All" ? countries.length : region.count;
        return `<button class="filter-chip${region.name === state.region ? " is-active" : ""}" type="button" data-region="${escapeHTML(region.name)}" aria-pressed="${region.name === state.region}">${escapeHTML(localRegionName(region.name))} <span>${count}</span></button>`;
      })
      .join("");
  }

  function updateRegion(regionName) {
    if (regionName !== "All" && !regions.some((region) => region.name === regionName)) return;
    state.region = regionName;
    const activeLabel = localRegionName(regionName);
    dom.stageRegion.textContent = activeLabel.toUpperCase();
    dom.regionLabel.textContent = activeLabel;
    Array.from(dom.regionFilter.querySelectorAll("[data-region]")).forEach((button) => {
      const active = button.dataset.region === regionName;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderFeatured();
  }

  function renderFeatured() {
    const codes = CURATED[state.region] || CURATED.All;
    const featured = codes.map((code) => byCode.get(code)).filter(Boolean);
    dom.featuredList.innerHTML = featured
      .map((country, index) => `
        <button class="muse-button" type="button" data-code="${escapeHTML(country.code)}">
          <span class="muse-index">${pad(index + 1)}</span>
          <span class="muse-main">
            <span class="muse-name">${escapeHTML(localCountryName(country))}</span>
            <span class="muse-note">${escapeHTML(country.capital)}  ·  ${escapeHTML(localRegionName(country.region))}</span>
          </span>
          <span class="muse-cost">${money(country.cost)}<small>${escapeHTML(t("common.perDayShort"))}</small></span>
          <span class="muse-arrow" aria-hidden="true">↗</span>
        </button>
      `)
      .join("");
  }

  /* ---------- search ---------- */

  function findCountries(query) {
    const normalized = normalizeName(query);
    if (!normalized) return [];
    const terms = normalized.split(" ").filter(Boolean);

    return countries
      .map((country) => {
        const haystack = normalizeName(`${I18N.searchText(country)} ${country.code} ${CODE_ALIASES[country.code] || ""}`);
        if (!terms.every((term) => haystack.includes(term))) return null;

        const name = normalizeName(localCountryName(country));
        const capital = normalizeName(country.capital);
        let score = 0;
        if (name === normalized) score += 100;
        if (name.startsWith(normalized)) score += 50;
        if (capital === normalized) score += 35;
        if (capital.startsWith(normalized)) score += 20;
        if (name.includes(normalized)) score += 10;
        if (country.code.toLowerCase() === normalized) score += 80;

        return { country, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || localCountryName(a.country).localeCompare(localCountryName(b.country)))
      .slice(0, 7)
      .map((entry) => entry.country);
  }

  function hideSearchResults() {
    dom.searchResults.hidden = true;
    dom.countrySearch.setAttribute("aria-expanded", "false");
    dom.searchResults.innerHTML = "";
    state.searchResults = [];
    state.searchActive = -1;
  }

  function renderSearchResults(query) {
    const results = findCountries(query);
    state.searchResults = results;
    state.searchActive = results.length ? 0 : -1;

    if (!query.trim()) {
      hideSearchResults();
      return;
    }

    if (!results.length) {
      dom.searchResults.innerHTML = `<div class="search-empty"><strong>${escapeHTML(t("search.noMatch", { query: query.trim() }))}</strong><br>${escapeHTML(t("search.noMatchHint"))}</div>`;
      dom.searchResults.hidden = false;
      dom.countrySearch.setAttribute("aria-expanded", "true");
      return;
    }

    dom.searchResults.innerHTML = results
      .map((country, index) => `
        <button class="search-result${index === 0 ? " is-active" : ""}" type="button" role="option" aria-selected="${index === 0}" data-code="${escapeHTML(country.code)}">
          <span class="result-code">${escapeHTML(country.code)}</span>
          <span>
            <span class="result-name">${escapeHTML(localCountryName(country))}</span>
            <span class="result-meta">${escapeHTML(country.capital)}  ·  ${escapeHTML(I18N.bestTime(country.best))}</span>
          </span>
          <span class="result-region">${escapeHTML(localRegionName(country.region))}</span>
        </button>
      `)
      .join("");

    dom.searchResults.hidden = false;
    dom.countrySearch.setAttribute("aria-expanded", "true");
    dom.searchResults.scrollTop = 0;
  }

  function highlightSearchResult(index) {
    if (!state.searchResults.length) return;
    state.searchActive = (index + state.searchResults.length) % state.searchResults.length;
    Array.from(dom.searchResults.querySelectorAll(".search-result")).forEach((button, buttonIndex) => {
      const active = buttonIndex === state.searchActive;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      if (active) button.scrollIntoView({ block: "nearest" });
    });
  }

  function chooseSearchResult(country) {
    if (!country) return;
    dom.countrySearch.value = localCountryName(country);
    dom.searchClear.hidden = false;
    hideSearchResults();
    dom.countrySearch.blur();
    selectCountry(country.code, { focus: true });
  }

  function initSearch() {
    dom.countrySearch.addEventListener("input", () => {
      const query = dom.countrySearch.value;
      dom.searchClear.hidden = !query;
      renderSearchResults(query);
    });

    dom.countrySearch.addEventListener("focus", () => {
      if (dom.countrySearch.value.trim()) renderSearchResults(dom.countrySearch.value);
    });

    dom.countrySearch.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        if (!state.searchResults.length && dom.countrySearch.value.trim()) {
          renderSearchResults(dom.countrySearch.value);
        }
        event.preventDefault();
        highlightSearchResult(state.searchActive + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        highlightSearchResult(state.searchActive - 1);
      } else if (event.key === "Enter") {
        if (state.searchResults.length) {
          event.preventDefault();
          chooseSearchResult(state.searchResults[Math.max(0, state.searchActive)]);
        }
      } else if (event.key === "Escape") {
        hideSearchResults();
        dom.countrySearch.blur();
      }
    });

    dom.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (state.searchResults.length) {
        chooseSearchResult(state.searchResults[Math.max(0, state.searchActive)]);
      } else {
        const query = dom.countrySearch.value.trim();
        if (!query) return;
        const country = findCountries(query)[0];
        if (country) chooseSearchResult(country);
      }
    });

    dom.searchClear.addEventListener("click", () => {
      dom.countrySearch.value = "";
      dom.searchClear.hidden = true;
      hideSearchResults();
      dom.countrySearch.focus();
    });

    dom.searchResults.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
    });

    dom.searchResults.addEventListener("click", (event) => {
      const button = event.target.closest("[data-code]");
      if (!button) return;
      const country = byCode.get(button.dataset.code);
      if (country) chooseSearchResult(country);
    });

    document.addEventListener("pointerdown", (event) => {
      if (!dom.searchForm.contains(event.target)) hideSearchResults();
    });
  }

  /* ---------- country dossier ---------- */

  function renderCountry(country) {
    const added = state.trip.some((item) => item.code === country.code);
    const displayName = localCountryName(country);
    const longTitle = displayName.length > 17 ? " long-title" : "";
    const tier = costTier(country.cost);
    const vibe = isBangla()
      ? t("country.vibeBn", {
        name: displayName,
        one: country.highlights[0],
        two: country.highlights[1],
        three: country.highlights[2]
      })
      : country.vibe;
    const countLabel = t("country.count", { number: pad(country.id, 3) });

    dom.countryView.innerHTML = `
      <button class="back-button" type="button" data-action="back">
        <span aria-hidden="true">←</span> ${escapeHTML(t("country.back"))}
      </button>
      <article class="country-dossier" aria-label="${escapeHTML(t("country.guideAria", { name: displayName }))}">
        <div class="dossier-topline">
          <span class="dossier-region">${escapeHTML(localRegionName(country.region))}  /  ${escapeHTML(countLabel)}</span>
          <span class="dossier-coord">${escapeHTML(coordinateLabel(country.lat, country.lon))}</span>
        </div>

        <div class="dossier-title-row">
          <span class="dossier-code" aria-hidden="true">${escapeHTML(country.code)}</span>
          <div>
            <h2 class="${longTitle.trim()}">${escapeHTML(displayName)}</h2>
            <span class="dossier-subline">${escapeHTML(country.capital)}  ·  ${country.lat.toFixed(1)}°${country.lat >= 0 ? "N" : "S"}</span>
          </div>
        </div>

        <p class="dossier-vibe">${escapeHTML(vibe)}</p>

        <div class="dossier-facts">
          <div class="fact"><span>${escapeHTML(t("fact.capital"))}</span><strong>${escapeHTML(country.capital)}</strong></div>
          <div class="fact"><span>${escapeHTML(t("fact.best"))}</span><strong>${escapeHTML(I18N.bestTime(country.best))}</strong></div>
          <div class="fact"><span>${escapeHTML(t("fact.currency"))}</span><strong>${escapeHTML(I18N.currencyLabel(country.currency))}</strong></div>
          <div class="fact"><span>${escapeHTML(t("fact.language"))}</span><strong>${escapeHTML(I18N.languageLabel(country.language))}</strong></div>
        </div>

        <div class="dossier-highlights">
          <div class="dossier-section-head"><span>${escapeHTML(t("country.reasons"))}</span><span>${escapeHTML(t("country.fieldNotes"))}</span></div>
          <ol class="highlight-list">
            ${country.highlights.map((highlight, index) => `
              <li><span>${pad(index + 1)}</span><strong>${escapeHTML(highlight)}</strong></li>
            `).join("")}
          </ol>
        </div>

        <div class="dossier-budget">
          <div class="dossier-budget-main">
            <span class="dossier-cost">${money(country.cost)}</span>
            <small>${escapeHTML(t("country.perDay"))}<br>${escapeHTML(t("country.planningEstimate"))}</small>
          </div>
          <span class="budget-tier">${escapeHTML(tier)}</span>
        </div>

        <div class="dossier-actions">
          <button class="add-button${added ? " is-added" : ""}" type="button" data-add="${escapeHTML(country.code)}">
            ${escapeHTML(added ? t("country.openTrip") : t("country.add"))}${added ? "  →" : "  +"}
          </button>
          <button class="dossier-close" type="button" data-action="close" aria-label="${escapeHTML(t("country.closeAria"))}">×</button>
        </div>

        <p class="dossier-footnote">${escapeHTML(t("country.footnote"))}</p>
      </article>
    `;
  }

  function syncAddButton() {
    if (!state.selected) return;
    const button = dom.countryView.querySelector("[data-add]");
    if (!button) return;
    const added = state.trip.some((item) => item.code === state.selected.code);
    button.classList.toggle("is-added", added);
    button.innerHTML = added ? `${escapeHTML(t("country.openTrip"))}  →` : `${escapeHTML(t("country.add"))}  +`;
  }

  function selectCountry(code, options = {}) {
    const country = byCode.get(code);
    if (!country) return;

    state.selected = country;
    hideStageNudge();
    renderCountry(country);
    dom.discoverView.hidden = true;
    dom.countryView.hidden = false;

    globe.select(country.code);
    if (options.focus !== false) {
      globe.focus(country);
      setAutoRotate(false);
    }

    if (window.innerWidth <= 1120) {
      window.setTimeout(() => {
        dom.countryView.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }, 70);
    } else {
      dom.railScroll.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }

    document.title = `${localCountryName(country)} — ROAM`;
  }

  function resetToDiscover(options = {}) {
    state.selected = null;
    globe.select(null);
    globe.cancelFocus();
    setActiveNav("explore");
    dom.countryView.hidden = true;
    dom.discoverView.hidden = false;
    dom.railScroll.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    document.title = `ROAM — ${t("brand.sub")}`;
    if (options.spin !== false) setAutoRotate(true);
  }

  function handleCountryViewClick(event) {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      const country = byCode.get(addButton.dataset.add);
      if (!country) return;
      if (state.trip.some((item) => item.code === country.code)) {
        openTripDrawer();
      } else {
        addToTrip(country);
      }
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "back" || actionButton.dataset.action === "close") {
      resetToDiscover();
    }
  }

  /* ---------- trip planner ---------- */

  function addToTrip(country) {
    if (!country || state.trip.some((item) => item.code === country.code)) return;
    state.trip.push({ code: country.code, nights: 3 });
    saveTrip();
    renderTrip();
    syncAddButton();
    showToast(t("toast.added", { name: localCountryName(country) }));
  }

  function removeFromTrip(code, name) {
    state.trip = state.trip.filter((item) => item.code !== code);
    saveTrip();
    renderTrip();
    showToast(t("toast.removed", { name }));
  }

  function changeNights(code, delta) {
    const item = state.trip.find((entry) => entry.code === code);
    if (!item) return;
    item.nights = clamp(item.nights + delta, 1, 21);
    saveTrip();
    renderTrip();
  }

  function renderTrip() {
    const entries = tripEntries();
    const count = entries.length;
    const nights = entries.reduce((total, entry) => total + entry.nights, 0);
    const distance = tripDistance(entries);
    const budget = entries.reduce((total, entry) => total + entry.cost * entry.nights, 0);

    dom.navTripCount.textContent = String(count);
    dom.dockTripCount.textContent = String(count);
    dom.navTripCount.classList.toggle("has-items", count > 0);
    dom.dockTripCount.classList.toggle("has-items", count > 0);
    dom.tripEmpty.hidden = count > 0;
    dom.tripContent.hidden = count === 0;

    if (!count) {
      dom.routePill.hidden = true;
      dom.itineraryOutput.hidden = true;
      dom.buildTripLabel.textContent = t("trip.craft");
      return;
    }

    dom.tripStopCount.textContent = String(count);
    dom.tripNightCount.textContent = String(nights);
    dom.tripStopsLabel.textContent = t(count === 1 ? "common.stop" : "common.stops");
    dom.tripNightsLabel.textContent = t(nights === 1 ? "common.night" : "common.nights");
    dom.tripDistance.textContent = compactDistance(distance);
    dom.tripBudget.textContent = compactMoney(budget);
    dom.routePill.hidden = false;
    dom.routePillText.textContent = I18N.tripCountText(count, nights);

    dom.routeLine.innerHTML = entries
      .map((entry, index) => `${index ? '<span class="route-dash"></span>' : ""}<span class="route-node" title="${escapeHTML(localCountryName(entry))}"></span>`)
      .join("");

    dom.tripList.innerHTML = entries
      .map((entry, index) => `
        <li class="trip-stop" data-code="${escapeHTML(entry.code)}">
          <span class="stop-number">${pad(index + 1)}</span>
          <div class="stop-main">
            <span class="stop-name">${escapeHTML(localCountryName(entry))} <span>${escapeHTML(entry.code)}</span></span>
            <span class="stop-meta">${escapeHTML(entry.capital)}  ·  ${escapeHTML(localRegionName(entry.region))}</span>
          </div>
          <div class="night-stepper" aria-label="${escapeHTML(t("trip.nightsAria", { name: localCountryName(entry) }))}">
            <button class="night-button" type="button" data-step="-1" aria-label="${escapeHTML(t("trip.fewerNights", { name: localCountryName(entry) }))}">−</button>
            <span class="night-value">${entry.nights}<small>${escapeHTML(t("common.nightShort"))}</small></span>
            <button class="night-button" type="button" data-step="1" aria-label="${escapeHTML(t("trip.moreNights", { name: localCountryName(entry) }))}">+</button>
          </div>
          <button class="remove-stop" type="button" data-remove aria-label="${escapeHTML(t("trip.removeAria", { name: localCountryName(entry) }))}">×</button>
        </li>
      `)
      .join("");

    dom.itineraryOutput.hidden = true;
    dom.buildTripLabel.textContent = t("trip.craft");
    syncAddButton();
  }

  function pathDistance(entries, order) {
    let total = 0;
    for (let index = 1; index < order.length; index += 1) {
      total += haversine(entries[order[index - 1]], entries[order[index]]);
    }
    return total;
  }

  function shortestOrder(entries) {
    if (entries.length < 3) return { order: entries.map((_, index) => index), distance: tripDistance(entries) };
    let best = null;

    for (let start = 0; start < entries.length; start += 1) {
      const remaining = new Set(entries.map((_, index) => index));
      remaining.delete(start);
      const order = [start];
      while (remaining.size) {
        const current = entries[order[order.length - 1]];
        let next = null;
        let nearest = Infinity;
        remaining.forEach((index) => {
          const distance = haversine(current, entries[index]);
          if (distance < nearest) {
            nearest = distance;
            next = index;
          }
        });
        order.push(next);
        remaining.delete(next);
      }
      const distance = pathDistance(entries, order);
      if (!best || distance < best.distance) best = { order, distance };
    }

    let order = best.order.slice();
    let distance = best.distance;
    let improved = true;
    let guard = 0;

    while (improved && guard < 30) {
      improved = false;
      guard += 1;
      for (let start = 0; start < order.length - 1 && !improved; start += 1) {
        for (let end = start + 1; end < order.length; end += 1) {
          const candidate = order.slice(0, start).concat(order.slice(start, end + 1).reverse(), order.slice(end + 1));
          const candidateDistance = pathDistance(entries, candidate);
          if (candidateDistance < distance - 1) {
            order = candidate;
            distance = candidateDistance;
            improved = true;
            break;
          }
        }
      }
    }

    return { order, distance };
  }

  function shortenRoute() {
    const entries = tripEntries();
    if (entries.length < 3) {
      showToast(t("toast.needThree"));
      return;
    }
    if (entries.length > 20) {
      showToast(t("toast.tooMany"));
      return;
    }

    const before = tripDistance(entries);
    const result = shortestOrder(entries);
    const saved = before - result.distance;

    state.trip = result.order.map((index) => ({
      code: entries[index].code,
      nights: entries[index].nights
    }));
    saveTrip();
    renderTrip();

    if (saved > 1) {
      showToast(t("toast.routeTightened", { km: compactNumber(Math.round(saved)) }));
    } else {
      showToast(t("toast.routeTight"));
    }
  }

  function buildItinerary() {
    const entries = tripEntries();
    if (!entries.length) return;

    const totalNights = entries.reduce((total, entry) => total + entry.nights, 0);
    let day = 1;
    let blocks = "";

    entries.forEach((entry, stopIndex) => {
      const stopStart = day;
      let days = "";

      for (let index = 0; index < entry.nights; index += 1) {
        let description = "";
        if (index === 0) {
          description = escapeHTML(t("trip.arrive", {
            capital: entry.capital,
            country: localCountryName(entry)
          }));
        } else if (index === entry.nights - 1) {
          description = escapeHTML(t("trip.lastLook", { capital: entry.capital }));
        } else {
          const highlight = entry.highlights[(index - 1) % entry.highlights.length];
          description = escapeHTML(t("trip.highlightDay", { highlight }));
        }

        days += `<div class="itinerary-day"><span>${escapeHTML(t("common.day").toUpperCase())} ${pad(day)}</span><p>${description}</p></div>`;
        day += 1;
      }

      const range = entry.nights === 1
        ? `${t("common.day")} ${pad(stopStart)}`
        : `${t("common.days")} ${pad(stopStart)}–${pad(day - 1)}`;
      blocks += `
        <div class="itinerary-stop-block">
          <div class="itinerary-stop-title">
            <h4>${pad(stopIndex + 1)} / ${escapeHTML(localCountryName(entry))}</h4>
            <small>${escapeHTML(range)}  ·  ${entry.nights} ${escapeHTML(t(entry.nights === 1 ? "common.night" : "common.nights"))}</small>
          </div>
          ${days}
        </div>
      `;
    });

    const nightWord = t(totalNights === 1 ? "common.night" : "common.nights");
    const stopWord = t(entries.length === 1 ? "common.stop" : "common.stops");
    dom.itineraryOutput.innerHTML = `
      <div class="itinerary-header">
        <h3>${escapeHTML(t("trip.itineraryTitle1"))}<br>${escapeHTML(t("trip.itineraryTitle2"))}</h3>
        <span>${totalNights} ${escapeHTML(nightWord)}  ·  ${entries.length} ${escapeHTML(stopWord)}</span>
      </div>
      ${blocks}
      <p class="dossier-footnote">${escapeHTML(t("trip.itineraryFoot"))}</p>
    `;
    dom.itineraryOutput.hidden = false;
    dom.buildTripLabel.textContent = t("trip.refresh");
    showToast(t("toast.itineraryDrafted"));

    window.setTimeout(() => {
      if (dom.itineraryOutput.hidden) return;
      const offset = dom.itineraryOutput.offsetTop - 24;
      document.querySelector(".drawer-body")?.scrollTo({ top: offset, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }, 80);
  }

  function openTripDrawer() {
    if (state.guideOpen) closeGuide();
    if (state.appearanceOpen) closeAppearance();
    renderTrip();
    state.lastFocus = document.activeElement;
    state.drawerOpen = true;
    dom.tripDrawer.classList.add("is-open");
    dom.tripDrawer.setAttribute("aria-hidden", "false");
    setActiveNav("itinerary");
    document.body.classList.add("drawer-open");
    window.setTimeout(() => dom.closeDrawer.focus(), 120);
  }

  function closeTripDrawer() {
    if (!state.drawerOpen) return;
    state.drawerOpen = false;
    dom.tripDrawer.classList.remove("is-open");
    dom.tripDrawer.setAttribute("aria-hidden", "true");
    setActiveNav("explore");
    document.body.classList.remove("drawer-open");
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus({ preventScroll: true });
    }
  }

  function trapDrawerFocus(event) {
    if (!state.drawerOpen || event.key !== "Tab") return;
    const focusable = Array.from(dom.tripDrawer.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function focusSearch() {
    if (state.guideOpen) closeGuide();
    if (state.appearanceOpen) closeAppearance();
    if (state.drawerOpen) closeTripDrawer();
    if (state.selected) resetToDiscover();
    dom.countrySearch.focus({ preventScroll: true });
    if (window.innerWidth <= 1120) {
      dom.searchBox.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    }
  }

  function handleGlobalKeydown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      if (state.guideOpen) closeGuide();
      if (state.appearanceOpen) closeAppearance();
      event.preventDefault();
      focusSearch();
      return;
    }

    if (event.key === "Escape") {
      if (state.guideOpen) {
        closeGuide();
      } else if (state.appearanceOpen) {
        closeAppearance();
      } else if (state.drawerOpen) {
        closeTripDrawer();
      } else if (!dom.searchResults.hidden) {
        hideSearchResults();
        dom.countrySearch.blur();
      } else if (state.selected) {
        resetToDiscover();
      }
      return;
    }

    if (event.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) {
      event.preventDefault();
      focusSearch();
    }

    trapGuideFocus(event);
    trapAppearanceFocus(event);
    trapDrawerFocus(event);
  }

  function showStageNudge(duration = 12000) {
    if (!dom.stageNudge || state.selected || state.trip.length) return;
    window.clearTimeout(state.stageNudgeTimer);
    dom.stageNudge.classList.add("is-visible");
    state.stageNudgeTimer = window.setTimeout(() => {
      dom.stageNudge.classList.remove("is-visible");
    }, duration);
  }

  function hideStageNudge() {
    if (!dom.stageNudge) return;
    window.clearTimeout(state.stageNudgeTimer);
    dom.stageNudge.classList.remove("is-visible");
  }

  function markGuideSeen() {
    try {
      window.localStorage.setItem(GUIDE_KEY, "1");
    } catch (error) {
      /* ignore */
    }
  }

  function openGuide() {
    if (state.guideOpen) return;
    if (state.appearanceOpen) closeAppearance();
    if (state.drawerOpen) closeTripDrawer();
    hideSearchResults();
    state.guideLastFocus = document.activeElement;
    state.guideOpen = true;
    dom.guideModal.classList.add("is-open");
    dom.guideModal.setAttribute("aria-hidden", "false");
    dom.dockExplore.classList.remove("is-active");
    dom.dockItinerary.classList.remove("is-active");
    dom.dockExplore.removeAttribute("aria-current");
    dom.dockItinerary.removeAttribute("aria-current");
    dom.dockGuide.classList.add("is-active");
    document.body.classList.add("guide-open");
    window.setTimeout(() => dom.closeGuide.focus({ preventScroll: true }), 120);
  }

  function closeGuide() {
    if (!state.guideOpen) return;
    state.guideOpen = false;
    dom.guideModal.classList.remove("is-open");
    dom.guideModal.setAttribute("aria-hidden", "true");
    dom.dockGuide.classList.remove("is-active");
    document.body.classList.remove("guide-open");
    markGuideSeen();
    if (state.guideLastFocus && typeof state.guideLastFocus.focus === "function") {
      state.guideLastFocus.focus({ preventScroll: true });
    }
    setActiveNav(state.drawerOpen ? "itinerary" : "explore");
    if (!state.selected) showStageNudge(9000);
  }

  function trapGuideFocus(event) {
    if (!state.guideOpen || event.key !== "Tab") return;
    const focusable = Array.from(dom.guideModal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openAppearance() {
    if (state.appearanceOpen) return;
    if (state.guideOpen) closeGuide();
    if (state.drawerOpen) closeTripDrawer();
    hideSearchResults();
    state.appearanceLastFocus = document.activeElement;
    state.appearanceOpen = true;
    dom.appearanceModal.classList.add("is-open");
    dom.appearanceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("appearance-open");
    if (window.ROAM_THEME && window.ROAM_THEME.refreshLabels) {
      window.ROAM_THEME.refreshLabels();
    }
    dom.appearanceButton.classList.add("is-active");
    dom.appearanceButton.setAttribute("aria-expanded", "true");
    dom.dockAppearance.classList.add("is-active");
    dom.dockAppearance.setAttribute("aria-expanded", "true");
    dom.dockAppearance.setAttribute("aria-current", "page");
    dom.dockExplore.classList.remove("is-active");
    dom.dockItinerary.classList.remove("is-active");
    dom.dockGuide.classList.remove("is-active");
    dom.dockExplore.removeAttribute("aria-current");
    dom.dockItinerary.removeAttribute("aria-current");
    dom.exploreNav.classList.remove("is-active");
    dom.itineraryNav.classList.remove("is-active");
    dom.exploreNav.removeAttribute("aria-current");
    dom.itineraryNav.removeAttribute("aria-current");
    window.setTimeout(() => dom.closeAppearance.focus({ preventScroll: true }), 120);
  }

  function closeAppearance() {
    if (!state.appearanceOpen) return;
    state.appearanceOpen = false;
    dom.appearanceModal.classList.remove("is-open");
    dom.appearanceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("appearance-open");
    dom.appearanceButton.classList.remove("is-active");
    dom.appearanceButton.setAttribute("aria-expanded", "false");
    dom.dockAppearance.classList.remove("is-active");
    dom.dockAppearance.setAttribute("aria-expanded", "false");
    dom.dockAppearance.removeAttribute("aria-current");
    setActiveNav(state.drawerOpen ? "itinerary" : "explore");
    if (state.appearanceLastFocus && typeof state.appearanceLastFocus.focus === "function") {
      state.appearanceLastFocus.focus({ preventScroll: true });
    }
  }

  function trapAppearanceFocus(event) {
    if (!state.appearanceOpen || event.key !== "Tab") return;
    const focusable = Array.from(dom.appearanceModal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function maybeAutoOpenGuide() {
    let seen = false;
    try {
      seen = window.localStorage.getItem(GUIDE_KEY) === "1";
    } catch (error) {
      seen = false;
    }
    if (seen) return;
    window.setTimeout(() => {
      if (!state.guideOpen && !state.drawerOpen && !state.appearanceOpen && !state.selected) openGuide();
    }, 1050);
  }

  /* ---------- global bindings ---------- */

  function bindUI() {
    dom.regionFilter.addEventListener("click", (event) => {
      const button = event.target.closest("[data-region]");
      if (button) updateRegion(button.dataset.region);
    });

    dom.featuredList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-code]");
      if (button) selectCountry(button.dataset.code, { focus: true });
    });

    dom.countryView.addEventListener("click", handleCountryViewClick);

    dom.itineraryNav.addEventListener("click", openTripDrawer);
    dom.routePill.addEventListener("click", openTripDrawer);
    dom.closeDrawer.addEventListener("click", closeTripDrawer);
    dom.guideNav.addEventListener("click", openGuide);
    dom.guidePrompt.addEventListener("click", openGuide);
    dom.dockGuide.addEventListener("click", openGuide);
    dom.closeGuide.addEventListener("click", closeGuide);
    dom.guideStart.addEventListener("click", closeGuide);
    dom.guideModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-guide]")) closeGuide();
    });
    dom.appearanceButton.addEventListener("click", openAppearance);
    dom.dockAppearance.addEventListener("click", openAppearance);
    dom.closeAppearance.addEventListener("click", closeAppearance);
    dom.appearanceModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-appearance]")) closeAppearance();
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (!button) return;
      const nextLanguage = button.dataset.lang;
      if (nextLanguage === state.lang) return;
      applyLanguage(nextLanguage);
    });

    dom.dockItinerary.addEventListener("click", openTripDrawer);
    dom.dockExplore.addEventListener("click", () => {
      if (state.drawerOpen) closeTripDrawer();
      if (state.guideOpen) closeGuide();
      resetToDiscover();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    dom.tripDrawer.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-drawer]")) closeTripDrawer();
    });

    dom.emptyFindButton.addEventListener("click", focusSearch);

    dom.tripList.addEventListener("click", (event) => {
      const item = event.target.closest(".trip-stop");
      if (!item) return;
      const country = byCode.get(item.dataset.code);
      if (!country) return;

      const stepButton = event.target.closest("[data-step]");
      if (stepButton) {
        changeNights(country.code, Number(stepButton.dataset.step));
        return;
      }

      if (event.target.closest("[data-remove]")) {
        removeFromTrip(country.code, localCountryName(country));
        return;
      }

      closeTripDrawer();
      selectCountry(country.code, { focus: true });
    });

    dom.sortRoute.addEventListener("click", shortenRoute);
    dom.buildTrip.addEventListener("click", buildItinerary);

    dom.clearTrip.addEventListener("click", () => {
      state.trip = [];
      saveTrip();
      renderTrip();
      if (state.selected) syncAddButton();
      showToast(t("toast.cleared"));
    });

    dom.brandHome.addEventListener("click", (event) => {
      event.preventDefault();
      if (state.drawerOpen) closeTripDrawer();
      resetToDiscover();
      if (window.innerWidth <= 1120) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });

    dom.exploreNav.addEventListener("click", () => {
      if (state.drawerOpen) closeTripDrawer();
      resetToDiscover();
      dom.railScroll.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    dom.surpriseTop.addEventListener("click", surpriseMe);

    dom.toggleSpin.addEventListener("click", () => {
      setAutoRotate(!state.autoRotate);
      if (!state.autoRotate) {
        showToast(t("toast.holdStill"));
      }
    });

    dom.zoomOut.addEventListener("click", () => globe.zoom(1));
    dom.zoomIn.addEventListener("click", () => globe.zoom(-1));
    dom.resetView.addEventListener("click", () => globe.reset());

    dom.globeStage.addEventListener("pointerenter", () => {
      state.stageHovered = true;
    });
    dom.globeStage.addEventListener("pointerleave", () => {
      state.stageHovered = false;
    });

    document.addEventListener("keydown", handleGlobalKeydown);
  }

  function surpriseMe() {
    const pool = countries.filter((country) => state.region === "All" || country.region === state.region);
    if (!pool.length) return;
    let choice = pool[Math.floor(Math.random() * pool.length)];
    if (state.selected && pool.length > 1 && choice.code === state.selected.code) {
      choice = pool[(pool.indexOf(choice) + 1) % pool.length];
    }
    updateRegion(state.region);
    selectCountry(choice.code, { focus: true });
    showToast(t("toast.wildcard", { name: localCountryName(choice) }));
  }

  /* ============================================================
     GLOBE
     WebGL sphere + a 2D overlay for crisp markers, routes and labels.
     Country geometry is fetched once and baked into two textures:
     a visual map and a flat ID map for pixel-perfect selection.
     ============================================================ */

  function initGlobe() {
    if (!window.THREE) {
      dom.globeLoader.innerHTML = `<p>${escapeHTML(t("globe.needsWebgl"))}</p><small>${escapeHTML(t("globe.stillWorks"))}</small>`;
      return;
    }

    const THREE = window.THREE;
    const stage = dom.globeStage;
    const canvas = dom.globeCanvas;
    const overlay = dom.overlayCanvas;
    const overlayCtx = overlay.getContext("2d");
    const tooltip = dom.globeTooltip;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch (error) {
      dom.globeLoader.innerHTML = `<p>${escapeHTML(t("globe.failed"))}</p><small>${escapeHTML(t("globe.stillWorks"))}</small>`;
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 3.35);
    const globeGroup = new THREE.Group();
    globeGroup.rotation.set(0.04, -1.95, 0);
    scene.add(globeGroup);

    let globeMesh = null;
    let material = null;
    let idCanvas = null;
    let idContext = null;
    let idColors = new Map();
    let idCodeByColor = new Map();
    let featureByCode = new Map();
    let featureShapes = [];
    let width = 1;
    let height = 1;
    let dpr = 1;
    let targetZoom = 3.35;
    let yawVelocity = 0;
    let pitchVelocity = 0;
    let dragging = false;
    let dragDistance = 0;
    let dragLastX = 0;
    let dragLastY = 0;
    let pinchStartDistance = 0;
    let pinchStartZoom = 3.35;
    let hoverCode = null;
    let selectedCode = null;
    let focusedOnCountry = false;
    let focusAnimation = null;
    let pointerCount = 0;
    let frameTime = performance.now();
    let markerScreens = [];
    let mapReady = false;
    let atlasReady = false;
    let fallbackAtlas = false;
    let mapCanvas = null;
    let atmosphereMaterial = null;
    let globeTheme = (window.ROAM_THEME && window.ROAM_THEME.getGlobeTheme()) || FALLBACK_GLOBE_THEME;
    const pointers = new Map();

    const globeUniforms = {
      uMap: { value: null },
      uIds: { value: null },
      uSelectedId: { value: new THREE.Vector3(0, 0, 0) },
      uHoverId: { value: new THREE.Vector3(0, 0, 0) },
      uHasSelected: { value: 0 },
      uHasHover: { value: 0 },
      uSelectionColor: { value: new THREE.Vector3(...globeTheme.selection.map((value) => value / 255)) },
      uHoverColor: { value: new THREE.Vector3(...globeTheme.hover.map((value) => value / 255)) },
      uRimColor: { value: new THREE.Vector3(...globeTheme.rim.map((value) => value / 255)) },
      uSpecularColor: { value: new THREE.Vector3(...globeTheme.specular.map((value) => value / 255)) }
    };

    /* ---------- texture baking ---------- */

    function buildCountryShapes(features, mapWidth, mapHeight) {
      const shapes = [];

      features.forEach((feature) => {
        const properties = feature.properties || {};
        const geometry = feature.geometry;
        if (!geometry) return;

        const code = resolveFeatureCode(properties);
        const country = code ? byCode.get(code) : null;
        const regionName = country
          ? country.region
          : normalizeName(properties.CONTINENT) === "north america"
            ? "North America"
            : normalizeName(properties.CONTINENT) === "south america"
              ? "South America"
              : properties.CONTINENT || "Antarctica";

        const polygons = geometry.type === "Polygon"
          ? [geometry.coordinates]
          : geometry.type === "MultiPolygon"
            ? geometry.coordinates
            : [];

        const rings = [];
        polygons.forEach((polygon) => {
          polygon.forEach((ring) => {
            const points = projectRing(ring, mapWidth, mapHeight);
            if (points.length > 2) rings.push(points);
          });
        });

        if (!rings.length) return;

        const variation = (hashString(code || properties.ADMIN || "land") % 17) - 8;
        shapes.push({
          feature,
          code,
          country,
          rings,
          variation,
          color: "",
          regionName
        });
      });

      return shapes;
    }

    function updateShapeColors() {
      featureShapes.forEach((shape) => {
        const palette = globeTheme.landPalette || {};
        const base = palette[shape.regionName] || globeTheme.land || [58, 76, 63];
        const variation = shape.variation;
        shape.color = `rgb(${clamp(base[0] + variation, 0, 255)}, ${clamp(base[1] + variation, 0, 255)}, ${clamp(base[2] + variation, 0, 255)})`;
      });
    }

    function cssRgb(color, alpha) {
      if (!Array.isArray(color)) return typeof color === "string" ? color : "rgb(0, 0, 0)";
      if (alpha === undefined) return `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
      return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
    }

    function rgbTriplet(color) {
      return Array.isArray(color) ? `${color[0]}, ${color[1]}, ${color[2]}` : "255, 117, 73";
    }

    function setThemeUniforms() {
      const set = (uniform, color) => {
        if (Array.isArray(color)) uniform.value.set(color[0] / 255, color[1] / 255, color[2] / 255);
      };
      set(globeUniforms.uSelectionColor, globeTheme.selection);
      set(globeUniforms.uHoverColor, globeTheme.hover);
      set(globeUniforms.uRimColor, globeTheme.rim);
      set(globeUniforms.uSpecularColor, globeTheme.specular);
      if (atmosphereMaterial) {
        set(atmosphereMaterial.uniforms.uAtmosphere, globeTheme.atmosphere);
        set(atmosphereMaterial.uniforms.uAtmosphereAlt, globeTheme.atmosphereAlt);
      }
    }

    function drawOcean(ctx, widthValue, heightValue) {
      const gradient = ctx.createLinearGradient(0, 0, 0, heightValue);
      gradient.addColorStop(0, cssRgb(globeTheme.oceanTop));
      gradient.addColorStop(0.32, cssRgb(globeTheme.oceanMid));
      gradient.addColorStop(0.68, cssRgb(globeTheme.oceanMid));
      gradient.addColorStop(1, cssRgb(globeTheme.oceanBottom));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, widthValue, heightValue);

      const glow = ctx.createRadialGradient(
        widthValue * 0.56,
        heightValue * 0.42,
        0,
        widthValue * 0.56,
        heightValue * 0.42,
        widthValue * 0.46
      );
      glow.addColorStop(0, cssRgb(globeTheme.oceanGlow, 0.22));
      glow.addColorStop(0.55, cssRgb(globeTheme.oceanMid, 0.08));
      glow.addColorStop(1, cssRgb(globeTheme.oceanBottom, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, widthValue, heightValue);
    }

    function drawGraticule(ctx, widthValue, heightValue) {
      ctx.save();
      ctx.strokeStyle = cssRgb(globeTheme.graticule, globeTheme.graticuleAlpha);
      ctx.lineWidth = Math.max(1, widthValue / 3000);
      ctx.setLineDash([Math.max(1, widthValue / 1100), Math.max(3, widthValue / 410)]);

      for (let longitude = -180; longitude <= 180; longitude += 15) {
        const x = ((longitude + 180) / 360) * widthValue;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, heightValue);
        ctx.stroke();
      }

      for (let latitude = -75; latitude <= 75; latitude += 15) {
        const y = ((90 - latitude) / 180) * heightValue;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(widthValue, y);
        ctx.stroke();
      }

      ctx.setLineDash([]);
      ctx.strokeStyle = cssRgb(globeTheme.graticule, Math.min(0.4, globeTheme.graticuleAlpha * 1.6));
      ctx.lineWidth = Math.max(1, widthValue / 2200);
      ctx.beginPath();
      ctx.moveTo(0, heightValue / 2);
      ctx.lineTo(widthValue, heightValue / 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawFeature(ctx, shape, mapWidth, fill, stroke) {
      for (const offset of [-mapWidth, 0, mapWidth]) {
        ctx.save();
        ctx.translate(offset, 0);
        for (const ring of shape.rings) {
          if (!ring.length) continue;
          ctx.beginPath();
          ctx.moveTo(ring[0][0], ring[0][1]);
          for (let index = 1; index < ring.length; index += 1) {
            ctx.lineTo(ring[index][0], ring[index][1]);
          }
          ctx.closePath();
          if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
          }
          if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    function makeIdColors() {
      const used = new Set();
      idColors = new Map();
      idCodeByColor = new Map();
      let attempt = 0;

      countries.forEach((country) => {
        let red;
        let green;
        let blue;
        let key;
        do {
          attempt += 1;
          red = 17 + ((attempt * 67) % 239);
          green = 17 + ((attempt * 109) % 239);
          blue = 17 + ((attempt * 149) % 239);
          key = (red << 16) | (green << 8) | blue;
        } while (used.has(key));
        used.add(key);
        idColors.set(country.code, { red, green, blue, key });
        idCodeByColor.set(key, country.code);
      });
    }

    function paintAtlasMap() {
      if (!mapCanvas) return;
      const mapWidth = mapCanvas.width;
      const mapHeight = mapCanvas.height;
      const mapContext = mapCanvas.getContext("2d");

      drawOcean(mapContext, mapWidth, mapHeight);
      drawGraticule(mapContext, mapWidth, mapHeight);

      if (fallbackAtlas) {
        mapContext.save();
        mapContext.globalCompositeOperation = "lighter";
        countries.forEach((country) => {
          const x = ((country.lon + 180) / 360) * mapWidth;
          const y = ((90 - country.lat) / 180) * mapHeight;
          const radius = Math.max(8, mapWidth / 280);
          const glow = mapContext.createRadialGradient(x, y, 0, x, y, radius);
          glow.addColorStop(0, cssRgb(globeTheme.land, 0.28));
          glow.addColorStop(1, cssRgb(globeTheme.land, 0));
          mapContext.fillStyle = glow;
          mapContext.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        });
        mapContext.restore();

        mapContext.fillStyle = cssRgb(globeTheme.marker, 0.48);
        countries.forEach((country) => {
          const x = ((country.lon + 180) / 360) * mapWidth;
          const y = ((90 - country.lat) / 180) * mapHeight;
          mapContext.beginPath();
          mapContext.arc(x, y, 1.7, 0, Math.PI * 2);
          mapContext.fill();
        });
        return;
      }

      updateShapeColors();
      mapContext.lineJoin = "round";
      mapContext.lineCap = "round";

      featureShapes.forEach((shape) => {
        drawFeature(mapContext, shape, mapWidth, shape.color, null);
      });

      const border = cssRgb(globeTheme.border, globeTheme.borderAlpha);
      mapContext.lineWidth = Math.max(1.1, mapWidth / 2500);
      featureShapes.forEach((shape) => {
        drawFeature(mapContext, shape, mapWidth, null, border);
      });

      drawGraticuleHighlights(mapContext, mapWidth, mapHeight);
    }

    function bakeTextures(features) {
      const maxTexture = renderer.capabilities.maxTextureSize || 4096;
      const requested = window.innerWidth < 1280 ? 2048 : 4096;
      const mapWidth = Math.max(1024, 2 ** Math.floor(Math.log2(Math.min(maxTexture, requested))));
      const mapHeight = Math.floor(mapWidth / 2);

      mapCanvas = document.createElement("canvas");
      mapCanvas.width = mapWidth;
      mapCanvas.height = mapHeight;

      idCanvas = document.createElement("canvas");
      idCanvas.width = mapWidth;
      idCanvas.height = mapHeight;
      idContext = idCanvas.getContext("2d", { willReadFrequently: true });

      featureShapes = buildCountryShapes(features || [], mapWidth, mapHeight);
      featureByCode = new Map();
      featureShapes.forEach((shape) => {
        if (shape.code) featureByCode.set(shape.code, shape);
      });

      fallbackAtlas = false;
      paintAtlasMap();

      makeIdColors();
      idContext.fillStyle = "#000";
      idContext.fillRect(0, 0, mapWidth, mapHeight);
      featureShapes.forEach((shape) => {
        if (!shape.code) return;
        const idColor = idColors.get(shape.code);
        if (!idColor) return;
        const fill = `rgb(${idColor.red}, ${idColor.green}, ${idColor.blue})`;
        drawFeature(idContext, shape, mapWidth, fill, null);
      });

      atlasReady = true;
      return { mapCanvas, mapWidth, mapHeight };
    }

    function drawGraticuleHighlights(ctx, mapWidth, mapHeight) {
      ctx.save();
      ctx.strokeStyle = cssRgb(globeTheme.selection, 0.14);
      ctx.lineWidth = Math.max(1, mapWidth / 2500);
      ctx.beginPath();
      ctx.moveTo(0, mapHeight * 0.5);
      ctx.lineTo(mapWidth, mapHeight * 0.5);
      ctx.stroke();
      ctx.restore();
    }

    function bakeFallbackTexture() {
      const mapWidth = 2048;
      const mapHeight = 1024;
      mapCanvas = document.createElement("canvas");
      mapCanvas.width = mapWidth;
      mapCanvas.height = mapHeight;

      idCanvas = document.createElement("canvas");
      idCanvas.width = mapWidth;
      idCanvas.height = mapHeight;
      idContext = idCanvas.getContext("2d", { willReadFrequently: true });
      idContext.fillStyle = "#000";
      idContext.fillRect(0, 0, mapWidth, mapHeight);

      featureShapes = [];
      featureByCode = new Map();
      fallbackAtlas = true;
      paintAtlasMap();
      atlasReady = true;
      return { mapCanvas, mapWidth, mapHeight };
    }

    function projectRing(ring, mapWidth, mapHeight) {
      if (!Array.isArray(ring) || ring.length < 3) return [];
      const points = [];
      let previousLongitude = Number(ring[0][0]);

      ring.forEach((coordinate) => {
        if (!Array.isArray(coordinate) || coordinate.length < 2) return;
        let longitude = Number(coordinate[0]);
        const latitude = Number(coordinate[1]);
        if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) return;

        while (longitude - previousLongitude > 180) longitude -= 360;
        while (longitude - previousLongitude < -180) longitude += 360;
        previousLongitude = longitude;

        points.push([
          ((longitude + 180) / 360) * mapWidth,
          ((90 - latitude) / 180) * mapHeight
        ]);
      });

      return points;
    }

    /* ---------- feature identity ---------- */

    const NAME_ALIASES = {
      "united states of america": "US",
      "russian federation": "RU",
      "dem rep congo": "CD",
      "democratic republic of the congo": "CD",
      "republic of the congo": "CG",
      "central african rep": "CF",
      "dominican rep": "DO",
      "eq guinea": "GQ",
      "s sudan": "SS",
      "solomon is": "SB",
      "bosnia and herz": "BA",
      "czech rep": "CZ",
      "czech republic": "CZ",
      "macedonia": "MK",
      "north macedonia": "MK",
      "swaziland": "SZ",
      "eswatini": "SZ",
      "cote d ivoire": "CI",
      "ivory coast": "CI",
      "burma": "MM",
      "lao pdr": "LA",
      "brunei darussalam": "BN",
      "republic of korea": "KR",
      "korea": "KR",
      "dem rep korea": "KP",
      "great britain": "GB",
      "turkiye": "TR",
      "east timor": "TL",
      "sao tome and principe": "ST",
      "antigua and barb": "AG",
      "st kitts and nevis": "KN",
      "saint vincent and the grenadines": "VC",
      "st vin and gren": "VC",
      "united arab emirates": "AE",
      "vatican": "VA",
      "palestine": "PS",
      "west bank": "PS",
      "north korea": "KP",
      "south korea": "KR"
    };

    const countryNames = new Map();
    countries.forEach((country) => {
      countryNames.set(normalizeName(country.name), country.code);
    });

    function resolveFeatureCode(properties) {
      const candidates = [properties.ISO_A2_EH, properties.ISO_A2, properties.WB_A2, properties.POSTAL];
      for (const candidate of candidates) {
        if (typeof candidate !== "string") continue;
        const code = candidate.trim().toUpperCase();
        if (code.length === 2 && byCode.has(code)) return code;
      }

      const name = normalizeName(properties.ADMIN || properties.NAME || properties.NAME_LONG || "");
      if (countryNames.has(name)) return countryNames.get(name);
      if (NAME_ALIASES[name]) return NAME_ALIASES[name];
      return null;
    }

    function hashString(value) {
      let hash = 2166136261;
      for (let index = 0; index < value.length; index += 1) {
        hash ^= value.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
      }
      return Math.abs(hash);
    }

    /* ---------- three scene ---------- */

    async function loadGeometry() {
      let lastError = null;
      for (const url of GEO_URLS) {
        try {
          const controller = new AbortController();
          const timeout = window.setTimeout(() => controller.abort(), 7000);
          const response = await fetch(url, { signal: controller.signal, mode: "cors" });
          window.clearTimeout(timeout);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const geo = await response.json();
          if (!geo || !Array.isArray(geo.features)) throw new Error("Invalid geometry");
          return geo.features;
        } catch (error) {
          lastError = error;
        }
      }
      throw lastError || new Error("Map data unavailable");
    }

    function createGlobe(geometry, isFallback) {
      if (!isFallback) {
        try {
          const baked = bakeTextures(geometry);
          applyTexture(baked.mapCanvas, baked.mapWidth, baked.mapHeight);
          mapReady = true;
        } catch (error) {
          console.warn("ROAM: map bake failed, using fallback", error);
          const baked = bakeFallbackTexture();
          applyTexture(baked.mapCanvas, baked.mapWidth, baked.mapHeight);
        }
      } else {
        const baked = bakeFallbackTexture();
        applyTexture(baked.mapCanvas, baked.mapWidth, baked.mapHeight);
      }

      atmosphereMaterial = new THREE.ShaderMaterial({
          uniforms: {
            uAtmosphere: { value: new THREE.Vector3(...globeTheme.atmosphere.map((value) => value / 255)) },
            uAtmosphereAlt: { value: new THREE.Vector3(...globeTheme.atmosphereAlt.map((value) => value / 255)) }
          },
          vertexShader: `
            varying vec3 vWorldNormal;
            varying vec3 vWorldPosition;
            void main() {
              vec4 worldPosition = modelMatrix * vec4(position, 1.0);
              vWorldPosition = worldPosition.xyz;
              vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
              gl_Position = projectionMatrix * viewMatrix * worldPosition;
            }
          `,
          fragmentShader: `
            uniform vec3 uAtmosphere;
            uniform vec3 uAtmosphereAlt;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPosition;
            void main() {
              vec3 normal = normalize(vWorldNormal);
              vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
              float rim = pow(1.0 - abs(dot(normal, viewDirection)), 3.4);
              vec3 color = mix(uAtmosphere, uAtmosphereAlt, rim * 0.7);
              gl_FragColor = vec4(color, rim * 0.42);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          side: THREE.BackSide,
          depthWrite: false
        });
      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.065, 64, 64),
        atmosphereMaterial
      );
      globeGroup.add(atmosphere);

      dom.globeLoader.classList.add("is-hidden");
      globe.ready = true;
      globe.select = (code) => {
        selectedCode = code && byCode.has(code) ? code : null;
        updateSelectionUniforms();
        focusedOnCountry = Boolean(selectedCode);
      };
      globe.focus = (country) => {
        if (!country) return;
        focusAnimation = makeFocusAnimation(country);
      };
      globe.cancelFocus = () => {
        focusAnimation = null;
        yawVelocity = 0;
        pitchVelocity = 0;
      };
      globe.zoom = (direction) => {
        targetZoom = clamp(targetZoom + direction * 0.34, 2.15, 4.75);
      };
      globe.reset = () => {
        targetZoom = 3.35;
        focusAnimation = makeRotationAnimation(-1.95, 0.04, 900);
        selectedCode = state.selected ? state.selected.code : null;
        updateSelectionUniforms();
        focusedOnCountry = Boolean(selectedCode);
        setAutoRotate(true);
      };

      updateSelectionUniforms();
      if (state.selected) {
        globe.select(state.selected.code);
        globe.focus(state.selected);
      }

      if (isFallback) {
        dom.stageRegion.textContent = t("stage.markersOnly");
        console.warn("ROAM: country outlines could not be loaded; falling back to marker-only globe.");
        showToast(t("toast.mapFallback"));
      }
    }

    function applyTexture(mapCanvas, mapWidth, mapHeight) {
      const mapTexture = new THREE.CanvasTexture(mapCanvas);
      mapTexture.wrapS = THREE.RepeatWrapping;
      mapTexture.wrapT = THREE.ClampToEdgeWrapping;
      mapTexture.minFilter = THREE.LinearMipmapLinearFilter;
      mapTexture.magFilter = THREE.LinearFilter;
      mapTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

      const idTexture = new THREE.CanvasTexture(idCanvas);
      idTexture.wrapS = THREE.RepeatWrapping;
      idTexture.wrapT = THREE.ClampToEdgeWrapping;
      idTexture.minFilter = THREE.NearestFilter;
      idTexture.magFilter = THREE.NearestFilter;
      idTexture.generateMipmaps = false;

      globeUniforms.uMap.value = mapTexture;
      globeUniforms.uIds.value = idTexture;

      const vertexShader = `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPosition;
        void main() {
          vUv = uv;
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `;

      const fragmentShader = `
        uniform sampler2D uMap;
        uniform sampler2D uIds;
        uniform vec3 uSelectedId;
        uniform vec3 uHoverId;
        uniform float uHasSelected;
        uniform float uHasHover;
        uniform vec3 uSelectionColor;
        uniform vec3 uHoverColor;
        uniform vec3 uRimColor;
        uniform vec3 uSpecularColor;
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPosition;

        void main() {
          vec3 base = texture2D(uMap, vUv).rgb;
          vec3 id = texture2D(uIds, vUv).rgb;

          float selected = uHasSelected * (1.0 - smoothstep(0.0005, 0.0025, distance(id, uSelectedId)));
          float hovered = uHasHover * (1.0 - smoothstep(0.0005, 0.0025, distance(id, uHoverId)));

          base = mix(base, uSelectionColor, selected * 0.52);
          base = mix(base, uHoverColor, hovered * 0.2);

          vec3 normal = normalize(vWorldNormal);
          vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
          vec3 lightDirection = normalize(vec3(-0.35, 0.72, 0.8));
          float diffuse = max(dot(normal, lightDirection), 0.0);
          float light = 0.52 + diffuse * 0.62;

          float rim = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.2);
          float specular = pow(max(dot(reflect(-lightDirection, normal), viewDirection), 0.0), 38.0);

          vec3 color = base * light;
          color += rim * uRimColor * 0.6;
          color += specular * uSpecularColor * 0.13;
          gl_FragColor = vec4(color, 1.0);
        }
      `;

      if (globeMesh && material) {
        material.uniforms = globeUniforms;
        material.needsUpdate = true;
        return;
      }

      material = new THREE.ShaderMaterial({
        uniforms: globeUniforms,
        vertexShader,
        fragmentShader
      });

      globeMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 80), material);
      globeGroup.add(globeMesh);
    }

    function colorVector(code) {
      const color = code ? idColors.get(code) : null;
      return color
        ? new THREE.Vector3(color.red / 255, color.green / 255, color.blue / 255)
        : new THREE.Vector3(0, 0, 0);
    }

    function updateSelectionUniforms() {
      if (!material) return;
      globeUniforms.uSelectedId.value.copy(colorVector(selectedCode));
      globeUniforms.uHoverId.value.copy(colorVector(hoverCode));
      // In marker-only fallback mode there is no ID texture. An all-black
      // selected ID would otherwise tint the entire sphere.
      globeUniforms.uHasSelected.value = selectedCode && idColors.has(selectedCode) ? 1 : 0;
      globeUniforms.uHasHover.value = hoverCode && idColors.has(hoverCode) ? 1 : 0;
    }

    function applyGlobeTheme(nextTheme) {
      if (!nextTheme) return;
      globeTheme = nextTheme;
      setThemeUniforms();
      if (!atlasReady) return;
      paintAtlasMap();
      if (globeUniforms.uMap.value) {
        globeUniforms.uMap.value.image = mapCanvas;
        globeUniforms.uMap.value.needsUpdate = true;
      }
    }

    /* ---------- projection + picking ---------- */

    function latLonToVector(latitude, longitude, radius = 1) {
      const phi = latitude * DEG;
      const lambda = longitude * DEG;
      return new THREE.Vector3(
        Math.cos(phi) * Math.cos(lambda),
        Math.sin(phi),
        -Math.cos(phi) * Math.sin(lambda)
      ).multiplyScalar(radius);
    }

    function uvToLatLon(uv) {
      return {
        latitude: uv.y * 180 - 90,
        longitude: uv.x * 360 - 180
      };
    }

    function nearestCountry(latitude, longitude, maxKm = 280) {
      let nearest = null;
      let nearestDistance = Infinity;
      countries.forEach((country) => {
        const distance = haversine(
          { lat: latitude, lon: longitude },
          { lat: country.lat, lon: country.lon }
        );
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = country;
        }
      });
      return nearest && nearestDistance <= maxKm ? nearest : null;
    }

    function hitUv(hit) {
      // Derive the coordinate from the hit point. This does not rely on
      // Raycaster.uv being populated for a custom ShaderMaterial.
      const localPoint = globeGroup.worldToLocal(hit.point.clone()).normalize();
      const latitude = Math.asin(clamp(localPoint.y, -1, 1));
      let longitude = Math.atan2(-localPoint.z, localPoint.x);
      if (longitude < -Math.PI) longitude += Math.PI * 2;
      return {
        x: (longitude + Math.PI) / (Math.PI * 2),
        y: latitude / Math.PI + 0.5
      };
    }

    function pickCodeAtUv(uv, allowNearest = true) {
      if (!idContext || !idCodeByColor.size) return null;
      const imageWidth = idCanvas.width;
      const imageHeight = idCanvas.height;
      const x = clamp(Math.floor(uv.x * imageWidth), 0, imageWidth - 1);
      const y = clamp(Math.floor((1 - uv.y) * imageHeight), 0, imageHeight - 1);

      const pixel = idContext.getImageData(x, y, 1, 1).data;
      let key = (pixel[0] << 16) | (pixel[1] << 8) | pixel[2];
      if (idCodeByColor.has(key)) return idCodeByColor.get(key);

      const sample = idContext.getImageData(
        clamp(x - 3, 0, imageWidth - 7),
        clamp(y - 3, 0, imageHeight - 7),
        7,
        7
      ).data;
      for (let index = 0; index < sample.length; index += 4) {
        key = (sample[index] << 16) | (sample[index + 1] << 8) | sample[index + 2];
        if (idCodeByColor.has(key)) return idCodeByColor.get(key);
      }

      if (!allowNearest) return null;
      const location = uvToLatLon(uv);
      return nearestCountry(location.latitude, location.longitude)?.code || null;
    }

    /* ---------- hover + click ---------- */

    function setHoveredCountry(code) {
      if (code === hoverCode) return;
      hoverCode = code || null;
      updateSelectionUniforms();

      if (!hoverCode) {
        tooltip.hidden = true;
        canvas.style.cursor = "grab";
        return;
      }

      const country = byCode.get(hoverCode);
      if (!country) {
        tooltip.hidden = true;
        return;
      }

      dom.tooltipCode.textContent = country.code;
      dom.tooltipName.textContent = localCountryName(country);
      dom.tooltipRegion.textContent = t("tooltip.region", { region: localRegionName(country.region) });
      tooltip.hidden = false;
      canvas.style.cursor = "pointer";
    }

    function positionTooltip(event) {
      const rect = stage.getBoundingClientRect();
      const x = clamp(event.clientX - rect.left, 12, width - 210);
      const y = clamp(event.clientY - rect.top, 42, height - 38);
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    }

    function updateHover(event) {
      if (pointers.size || dragging) return;
      const rect = canvas.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      const nearMarker = markerScreens.find((marker) => (
        Math.hypot(marker.x - localX, marker.y - localY) < 10
        && (!mapReady || !featureByCode.has(marker.code))
      ));
      if (nearMarker) {
        const country = byCode.get(nearMarker.code);
        setHoveredCountry(nearMarker.code);
        if (country) {
          dom.coordReadout.textContent = coordinateLabel(country.lat, country.lon);
          positionTooltip(event);
        }
        return;
      }

      pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      if (!globeMesh) return;
      const hits = raycaster.intersectObject(globeMesh, false);
      if (!hits.length) {
        setHoveredCountry(null);
        return;
      }

      const uv = hitUv(hits[0]);
      const code = pickCodeAtUv(uv);
      setHoveredCountry(code);

      if (code) {
        const location = uvToLatLon(uv);
        dom.coordReadout.textContent = coordinateLabel(location.latitude, location.longitude);
        positionTooltip(event);
      }
    }

    function handleGlobeClick(event) {
      const rect = stage.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;

      let nearestMarker = null;
      let nearestDistance = 14;
      markerScreens.forEach((marker) => {
        const distance = Math.hypot(marker.x - clickX, marker.y - clickY);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestMarker = marker;
        }
      });

      // Markers for tiny island nations (which Natural Earth's 110m data
      // omits) get priority. For normal countries, the shape under the cursor
      // is more accurate than the nearest dot.
      if (nearestMarker && (!mapReady || !featureByCode.has(nearestMarker.code))) {
        selectCountry(nearestMarker.code, { focus: true });
        return;
      }

      if (!globeMesh) return;
      pointerNdc.x = ((clickX) / width) * 2 - 1;
      pointerNdc.y = -(clickY / height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(globeMesh, false);
      if (!hits.length) return;

      const uv = hitUv(hits[0]);
      let code = pickCodeAtUv(uv, false);
      if (!code && nearestMarker) {
        code = nearestMarker.code;
      }
      if (!code && mapReady) {
        const location = uvToLatLon(uv);
        code = nearestCountry(location.latitude, location.longitude)?.code;
      }
      if (code && byCode.has(code)) {
        selectCountry(code, { focus: true });
      }
    }

    /* ---------- interaction ---------- */

    function pointerDistance(a, b) {
      return Math.hypot(a.x - b.x, a.y - b.y);
    }

    canvas.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      focusAnimation = null;
      yawVelocity = 0;
      pitchVelocity = 0;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      pointerCount = pointers.size;

      if (pointers.size === 1) {
        dragging = true;
        dragDistance = 0;
        dragLastX = event.clientX;
        dragLastY = event.clientY;
        tooltip.hidden = true;
      } else if (pointers.size === 2) {
        const values = Array.from(pointers.values());
        pinchStartDistance = pointerDistance(values[0], values[1]);
        pinchStartZoom = targetZoom;
        dragDistance = 99;
      }

      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (error) {
        /* ignore browsers without pointer capture support */
      }
    });

    canvas.addEventListener("pointermove", (event) => {
      if (pointers.has(event.pointerId)) {
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      }

      if (pointers.size >= 2) {
        const values = Array.from(pointers.values());
        const distance = pointerDistance(values[0], values[1]);
        if (distance > 0 && pinchStartDistance > 0) {
          targetZoom = clamp(pinchStartZoom * (pinchStartDistance / distance), 2.15, 4.75);
        }
        dragDistance = 99;
        return;
      }

      if (dragging && pointers.size === 1) {
        const dx = event.clientX - dragLastX;
        const dy = event.clientY - dragLastY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        dragLastX = event.clientX;
        dragLastY = event.clientY;

        globeGroup.rotation.y += dx * 0.0042;
        globeGroup.rotation.x = clamp(globeGroup.rotation.x + dy * 0.0037, -1.22, 1.22);
        yawVelocity = dx * 0.0026;
        pitchVelocity = dy * 0.002;
        return;
      }

      updateHover(event);
    });

    function releasePointer(event) {
      const wasSingle = pointers.size === 1;
      const wasClick = wasSingle && dragDistance < 6;
      pointers.delete(event.pointerId);
      pointerCount = pointers.size;

      if (!pointers.size) {
        dragging = false;
      } else {
        const remaining = Array.from(pointers.values())[0];
        dragLastX = remaining.x;
        dragLastY = remaining.y;
        dragDistance = 99;
      }

      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch (error) {
        /* ignore */
      }

      if (wasClick && event.type === "pointerup") {
        handleGlobeClick(event);
      }
    }

    canvas.addEventListener("pointerup", releasePointer);
    canvas.addEventListener("pointercancel", releasePointer);
    canvas.addEventListener("pointerleave", () => {
      if (!pointers.size) {
        setHoveredCountry(null);
        tooltip.hidden = true;
        canvas.style.cursor = "grab";
      }
    });

    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      targetZoom = clamp(targetZoom + event.deltaY * 0.0012, 2.15, 4.75);
    }, { passive: false });

    /* ---------- animation ---------- */

    function makeFocusAnimation(country) {
      const targetY = -Math.PI / 2 - country.lon * DEG;
      const targetX = clamp(country.lat * DEG, -1.22, 1.22);
      return makeRotationAnimation(targetY, targetX, 900);
    }

    function makeRotationAnimation(targetY, targetX, duration) {
      const startY = globeGroup.rotation.y;
      const startX = globeGroup.rotation.x;
      let deltaY = (targetY - startY) % (Math.PI * 2);
      if (deltaY > Math.PI) deltaY -= Math.PI * 2;
      if (deltaY < -Math.PI) deltaY += Math.PI * 2;
      return {
        start: performance.now(),
        duration,
        startY,
        startX,
        deltaY,
        targetX
      };
    }

    function updateFocusAnimation(now) {
      if (!focusAnimation) return false;
      const t = clamp((now - focusAnimation.start) / focusAnimation.duration, 0, 1);
      const eased = 1 - (1 - t) ** 3;
      globeGroup.rotation.y = focusAnimation.startY + focusAnimation.deltaY * eased;
      globeGroup.rotation.x = focusAnimation.startX + (focusAnimation.targetX - focusAnimation.startX) * eased;
      if (t >= 1) focusAnimation = null;
      return true;
    }

    function updateInertia(delta) {
      if (dragging || focusAnimation) return;
      if (Math.abs(yawVelocity) > 0.00005 || Math.abs(pitchVelocity) > 0.00005) {
        globeGroup.rotation.y += yawVelocity * delta;
        globeGroup.rotation.x = clamp(globeGroup.rotation.x + pitchVelocity * delta, -1.22, 1.22);
        yawVelocity *= 0.94;
        pitchVelocity *= 0.92;
      }
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the full sphere inside narrow stages. The camera is pulled back
      // by widening the lens rather than shrinking the globe's interactive area.
      const fit = Math.min(0.9 * camera.aspect, 0.94);
      camera.fov = clamp(2 * Math.atan(0.313 / fit) * (180 / Math.PI), 34, 52);
      camera.updateProjectionMatrix();

      overlay.width = Math.round(width * dpr);
      overlay.height = Math.round(height * dpr);
      overlay.style.width = `${width}px`;
      overlay.style.height = `${height}px`;
      overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function projectVector(world) {
      const projected = world.clone().project(camera);
      return {
        x: (projected.x * 0.5 + 0.5) * width,
        y: (-projected.y * 0.5 + 0.5) * height,
        z: projected.z
      };
    }

    function facingScore(world) {
      const normal = world.clone().normalize();
      const toCamera = camera.position.clone().sub(world).normalize();
      return normal.dot(toCamera);
    }

    function drawRoutes(now) {
      if (!globeMesh || state.trip.length < 2) return;
      const entries = tripEntries();
      if (entries.length < 2) return;

      overlayCtx.save();
      overlayCtx.strokeStyle = cssRgb(globeTheme.selection, 0.55);
      overlayCtx.lineWidth = 1.1;
      overlayCtx.setLineDash([3, 6]);
      overlayCtx.lineDashOffset = -(now * 0.015) % 900;

      for (let segment = 1; segment < entries.length; segment += 1) {
        const start = latLonToVector(entries[segment - 1].lat, entries[segment - 1].lon);
        const end = latLonToVector(entries[segment].lat, entries[segment].lon);
        const angle = start.angleTo(end);
        const steps = 64;
        let drawing = false;

        for (let index = 0; index <= steps; index += 1) {
          const t = index / steps;
          let point;
          if (angle < 0.0001) {
            point = start.clone();
          } else {
            point = start.clone().multiplyScalar(Math.sin((1 - t) * angle) / Math.sin(angle))
              .add(end.clone().multiplyScalar(Math.sin(t * angle) / Math.sin(angle)));
          }
          point.multiplyScalar(1.018).applyMatrix4(globeGroup.matrixWorld);
          const facing = facingScore(point);
          const screen = projectVector(point);

          if (facing > 0.035 && screen.z < 1) {
            if (!drawing) {
              overlayCtx.beginPath();
              overlayCtx.moveTo(screen.x, screen.y);
              drawing = true;
            } else {
              overlayCtx.lineTo(screen.x, screen.y);
            }
          } else if (drawing) {
            overlayCtx.stroke();
            drawing = false;
          }
        }
        if (drawing) overlayCtx.stroke();
      }

      overlayCtx.restore();
    }

    function drawMarkers(now) {
      markerScreens = [];
      if (!overlayCtx || !globeMesh) return;

      const inTrip = new Set(state.trip.map((item) => item.code));
      const selectedCountry = state.selected;
      const pulse = (Math.sin(now * 0.0024) + 1) / 2;
      const accentRgb = rgbTriplet(globeTheme.markerAccent);
      const hoverRgb = rgbTriplet(globeTheme.hover);
      const markerRgb = rgbTriplet(globeTheme.marker);
      const labelScale = Number(document.documentElement.style.getPropertyValue("--text-scale")) || 1;

      countries.forEach((country) => {
        const world = latLonToVector(country.lat, country.lon, 1.006).applyMatrix4(globeGroup.matrixWorld);
        const facing = facingScore(world);
        if (facing <= 0.015) return;

        const screen = projectVector(world);
        if (screen.z >= 1 || screen.x < -30 || screen.x > width + 30 || screen.y < -30 || screen.y > height + 30) return;

        markerScreens.push({ code: country.code, x: screen.x, y: screen.y, facing });

        const regionMatch = state.region === "All" || country.region === state.region;
        const isSelected = selectedCountry && selectedCountry.code === country.code;
        const isHovered = hoverCode === country.code;
        const isTrip = inTrip.has(country.code);
        const alpha = clamp(facing * 2.8, 0.12, 1);

        if (!regionMatch && !isSelected && !isTrip) {
          overlayCtx.beginPath();
          overlayCtx.arc(screen.x, screen.y, 1.1, 0, Math.PI * 2);
          overlayCtx.fillStyle = `rgba(${markerRgb}, ${alpha * 0.22})`;
          overlayCtx.fill();
          return;
        }

        const baseRadius = isSelected ? 4.4 : isTrip ? 3.6 : 2.7;
        let haloRadius = isSelected ? 13 : isHovered ? 9 : isTrip ? 8 : 5.5;
        const color = isSelected || isTrip ? accentRgb : isHovered ? hoverRgb : markerRgb;

        if (isSelected || isHovered || isTrip) {
          const halo = overlayCtx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, haloRadius);
          halo.addColorStop(0, `rgba(${color}, ${alpha * (isSelected || isTrip ? 0.22 : 0.12)})`);
          halo.addColorStop(1, `rgba(${color}, 0)`);
          overlayCtx.fillStyle = halo;
        } else {
          overlayCtx.fillStyle = `rgba(${color}, ${alpha * 0.1})`;
          haloRadius = 5;
        }
        overlayCtx.beginPath();
        overlayCtx.arc(screen.x, screen.y, haloRadius, 0, Math.PI * 2);
        overlayCtx.fill();

        overlayCtx.beginPath();
        overlayCtx.arc(screen.x, screen.y, baseRadius, 0, Math.PI * 2);
        overlayCtx.fillStyle = `rgba(${color}, ${alpha})`;
        overlayCtx.fill();

        if (isSelected) {
          overlayCtx.beginPath();
          overlayCtx.arc(screen.x, screen.y, 8 + pulse * 6, 0, Math.PI * 2);
          overlayCtx.strokeStyle = cssRgb(globeTheme.selection, 0.42 + pulse * 0.35);
          overlayCtx.lineWidth = 1;
          overlayCtx.stroke();

          overlayCtx.beginPath();
          overlayCtx.arc(screen.x, screen.y, 6, 0, Math.PI * 2);
          overlayCtx.strokeStyle = cssRgb(globeTheme.hover, 0.55 + pulse * 0.25);
          overlayCtx.lineWidth = 0.7;
          overlayCtx.stroke();
        } else if (isHovered) {
          overlayCtx.beginPath();
          overlayCtx.arc(screen.x, screen.y, 7, 0, Math.PI * 2);
          overlayCtx.strokeStyle = cssRgb(globeTheme.hover, alpha * 0.7);
          overlayCtx.lineWidth = 0.8;
          overlayCtx.stroke();
        } else if (isTrip) {
          overlayCtx.beginPath();
          overlayCtx.arc(screen.x, screen.y, 6, 0, Math.PI * 2);
          overlayCtx.strokeStyle = cssRgb(globeTheme.selection, alpha * 0.65);
          overlayCtx.lineWidth = 0.7;
          overlayCtx.stroke();
        }

        if (isSelected) {
          const label = localCountryName(country).toUpperCase();
          overlayCtx.font = isBangla()
            ? `500 ${(10.5 * labelScale).toFixed(1)}px "Noto Sans Bengali", sans-serif`
            : `500 ${(8.5 * labelScale).toFixed(1)}px "DM Mono", monospace`;
          const labelWidth = overlayCtx.measureText(label).width;
          const labelX = screen.x + 14;
          const labelY = screen.y - 13;
          if (screen.x < width - labelWidth - 40) {
            overlayCtx.save();
            overlayCtx.strokeStyle = cssRgb(globeTheme.selection, 0.55);
            overlayCtx.lineWidth = 0.8;
            overlayCtx.beginPath();
            overlayCtx.moveTo(screen.x + 6, screen.y - 5);
            overlayCtx.lineTo(screen.x + 12, screen.y - 10);
            overlayCtx.stroke();
            overlayCtx.fillStyle = cssRgb(globeTheme.label, 0.9);
            overlayCtx.fillText(label, labelX, labelY);
            overlayCtx.restore();
          }
        }
      });
    }

    function drawOverlay(now) {
      if (!overlayCtx) return;
      overlayCtx.clearRect(0, 0, width, height);
      drawRoutes(now);
      drawMarkers(now);
    }

    function animate(now) {
      requestAnimationFrame(animate);
      const delta = clamp((now - frameTime) / 16.667, 0.2, 2.4);
      frameTime = now;

      const animated = updateFocusAnimation(now);
      if (!animated) {
        updateInertia(delta);
        if (state.autoRotate && !state.stageHovered && !dragging) {
          globeGroup.rotation.y -= 0.00065 * delta;
        }
      }

      camera.position.z += (targetZoom - camera.position.z) * 0.09;
      globeGroup.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);

      renderer.render(scene, camera);
      drawOverlay(now);
    }

    /* ---------- boot ---------- */

    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener("resize", resize);
    }

    if (window.ROAM_THEME && window.ROAM_THEME.addGlobeListener) {
      window.ROAM_THEME.addGlobeListener(applyGlobeTheme);
    }

    requestAnimationFrame(animate);

    loadGeometry()
      .then((features) => createGlobe(features, false))
      .catch((error) => {
        console.warn("ROAM: geometry load failed", error);
        createGlobe(null, true);
      });
  }

  /* ---------- boot ---------- */

  function init() {
    dom.countryTotal.textContent = String(countries.length);
    const searchKbd = document.querySelector(".search-kbd");
    if (searchKbd && !/Mac|iPhone|iPad|iPod/i.test(navigator.platform || "")) {
      searchKbd.textContent = "CTRL K";
    }
    bindUI();
    initSearch();
    applyLanguage(state.lang, { initial: true });
    initGlobe();

    if (state.trip.length) {
      dom.routePill.hidden = false;
    }

    window.setTimeout(() => {
      if (!state.selected) showStageNudge(12000);
      maybeAutoOpenGuide();
    }, 650);
  }

  init();
})();
