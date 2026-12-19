/*
  ROAM — appearance engine
  Preset themes, custom colors, and a text-size scale that persists locally.
  It drives CSS custom properties and supplies a color palette for the 3D globe.
*/
(() => {
  "use strict";

  const STORAGE_KEY = "roam.appearance.v1";
  const REGION_NAMES = ["Europe", "Asia", "Africa", "North America", "South America", "Oceania", "Antarctica"];

  const FONT_STEPS = {
    small: 0.92,
    default: 1,
    large: 1.15,
    xlarge: 1.3
  };

  const PRESETS = {
    field: {
      colors: {
        background: "#06100d",
        sidebar: "#081511",
        text: "#f1ede2",
        accent: "#ff7549",
        ocean: "#0a252b",
        land: "#4e6b58"
      }
    },
    abyss: {
      colors: {
        background: "#040b18",
        sidebar: "#071226",
        text: "#eef5ff",
        accent: "#59d2ff",
        ocean: "#082544",
        land: "#2f6273"
      }
    },
    ember: {
      colors: {
        background: "#140b08",
        sidebar: "#1c0e0a",
        text: "#f7eee4",
        accent: "#ff8f58",
        ocean: "#2a1613",
        land: "#6a4635"
      }
    },
    paper: {
      colors: {
        background: "#f4efe4",
        sidebar: "#ece5d6",
        text: "#23251f",
        accent: "#d4522a",
        ocean: "#8cb8bf",
        land: "#bea57d"
      }
    }
  };

  const COLOR_KEYS = ["background", "sidebar", "text", "accent", "ocean", "land"];
  const PRESET_NAMES = Object.keys(PRESETS);
  const GLOBE_SHIFTS = {
    Europe: 0,
    Asia: 0.1,
    Africa: -0.1,
    "North America": -0.03,
    "South America": 0.05,
    Oceania: 0.08,
    Antarctica: 0.2
  };

  const PRESET_REGION_PALETTES = {
    field: {
      Europe: [54, 82, 67],
      Asia: [92, 83, 52],
      Africa: [89, 75, 45],
      "North America": [55, 82, 76],
      "South America": [70, 89, 53],
      Oceania: [48, 82, 79],
      Antarctica: [67, 82, 85]
    },
    abyss: {
      Europe: [35, 82, 101],
      Asia: [47, 92, 104],
      Africa: [38, 75, 92],
      "North America": [39, 85, 98],
      "South America": [48, 95, 105],
      Oceania: [41, 88, 104],
      Antarctica: [60, 97, 110]
    },
    ember: {
      Europe: [96, 65, 48],
      Asia: [116, 79, 50],
      Africa: [104, 66, 42],
      "North America": [90, 63, 53],
      "South America": [108, 75, 47],
      Oceania: [91, 67, 55],
      Antarctica: [112, 85, 68]
    },
    paper: {
      Europe: [167, 150, 117],
      Asia: [190, 164, 121],
      Africa: [150, 130, 100],
      "North America": [158, 147, 121],
      "South America": [168, 158, 120],
      Oceania: [148, 157, 132],
      Antarctica: [203, 199, 188]
    }
  };

  let state = loadState();
  let cachedGlobeTheme = null;
  let notifyTimer = 0;
  let lastGlobeKey = "";
  const globeListeners = [];

  /* ---------- color utilities ---------- */

  function clampByte(value) {
    return Math.min(255, Math.max(0, Math.round(value)));
  }

  function hexToRgb(value) {
    let hex = String(value || "").trim().replace(/^#/, "");
    if (hex.length === 3) {
      hex = hex.split("").map((character) => character + character).join("");
    }
    if (!/^[0-9a-f]{6}$/i.test(hex)) return [0, 0, 0];
    return [
      Number.parseInt(hex.slice(0, 2), 16),
      Number.parseInt(hex.slice(2, 4), 16),
      Number.parseInt(hex.slice(4, 6), 16)
    ];
  }

  function normalizeHex(value, fallback = "#06100d") {
    const input = String(value || "").trim();
    let hex = input.replace(/^#/, "");
    if (hex.length === 3) {
      hex = hex.split("").map((character) => character + character).join("");
    }
    if (!/^[0-9a-f]{6}$/i.test(hex)) return fallback.toLowerCase();
    return `#${hex.toLowerCase()}`;
  }

  function rgbToHex(rgb) {
    return `#${rgb.map((channel) => clampByte(channel).toString(16).padStart(2, "0")).join("")}`;
  }

  function rgbArray(value) {
    return hexToRgb(value);
  }

  function mix(colorA, colorB, amount) {
    const a = hexToRgb(colorA);
    const b = hexToRgb(colorB);
    const t = Math.min(1, Math.max(0, amount));
    return rgbToHex(a.map((channel, index) => channel + (b[index] - channel) * t));
  }

  function rgba(color, alpha) {
    const [red, green, blue] = hexToRgb(color);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  }

  function luminance(color) {
    const channels = hexToRgb(color).map((channel) => {
      const value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function isDarkColor(color) {
    return luminance(color) < 0.5;
  }

  function contrastInk(color) {
    const inkDark = "#0b100e";
    const inkLight = "#fffaf3";
    const base = luminance(color);
    const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    return contrast(base, luminance(inkLight)) >= contrast(base, luminance(inkDark)) ? inkLight : inkDark;
  }

  /* ---------- state ---------- */

  function colorsFromPreset(name) {
    const preset = PRESETS[name] || PRESETS.field;
    return { ...preset.colors };
  }

  function defaultState() {
    return {
      preset: "field",
      basePreset: "field",
      font: "default",
      colors: colorsFromPreset("field")
    };
  }

  function colorsMatch(a, b) {
    return COLOR_KEYS.every((key) => normalizeHex(a[key], "") === normalizeHex(b[key], ""));
  }

  function findPreset(colors) {
    return PRESET_NAMES.find((name) => colorsMatch(colors, PRESETS[name].colors)) || "custom";
  }

  function loadState() {
    try {
      const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
      if (!raw || typeof raw !== "object" || !raw.colors) return defaultState();

      const basePreset = PRESETS[raw.basePreset] ? raw.basePreset : PRESETS[raw.preset] ? raw.preset : "field";
      const colors = colorsFromPreset(basePreset);
      COLOR_KEYS.forEach((key) => {
        if (typeof raw.colors[key] === "string") {
          colors[key] = normalizeHex(raw.colors[key], colors[key]);
        }
      });

      return {
        preset: findPreset(colors),
        basePreset,
        font: Object.prototype.hasOwnProperty.call(FONT_STEPS, raw.font) ? raw.font : "default",
        colors
      };
    } catch (error) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* The appearance still applies for this session when storage is unavailable. */
    }
  }

  /* ---------- globe palette ---------- */

  function makeGlobePalette(colors) {
    const dark = isDarkColor(colors.background);
    const ocean = colors.ocean;
    const land = colors.land;
    const accent = colors.accent;
    const text = colors.text;
    const oceanIsLight = luminance(ocean) > 0.32;
    const landIsLight = luminance(land) > 0.32;

    const oceanTop = mix(ocean, "#000000", 0.2);
    const oceanBottom = mix(ocean, "#000000", 0.34);
    const oceanGlow = dark ? mix(ocean, accent, 0.38) : mix(ocean, "#ffffff", 0.28);
    const border = landIsLight ? mix(land, "#000000", 0.42) : mix(land, "#ffffff", 0.58);
    const graticule = oceanIsLight ? mix(ocean, "#000000", 0.58) : mix(ocean, "#ffffff", 0.55);
    const hover = dark ? mix(accent, "#ffffff", 0.45) : mix(accent, "#000000", 0.22);
    const atmosphere = dark ? mix(ocean, accent, 0.45) : mix(ocean, "#ffffff", 0.45);
    const atmosphereAlt = dark ? mix(accent, "#ffffff", 0.25) : mix(accent, "#ffffff", 0.55);
    const rim = mix(ocean, accent, 0.32);
    const specular = mix(text, "#ffffff", dark ? 0.4 : 0.25);

    const baseLand = PRESETS[state.basePreset] ? PRESETS[state.basePreset].colors.land : "";
    const presetPalette = baseLand && normalizeHex(baseLand) === normalizeHex(land)
      ? PRESET_REGION_PALETTES[state.basePreset]
      : null;
    const landPalette = {};
    REGION_NAMES.forEach((region) => {
      const shift = GLOBE_SHIFTS[region] || 0;
      landPalette[region] = presetPalette && presetPalette[region]
        ? presetPalette[region]
        : rgbArray(shift >= 0 ? mix(land, "#ffffff", shift) : mix(land, "#000000", Math.abs(shift)));
    });

    return {
      oceanTop: rgbArray(oceanTop),
      oceanMid: rgbArray(ocean),
      oceanBottom: rgbArray(oceanBottom),
      oceanGlow: rgbArray(oceanGlow),
      land: rgbArray(land),
      landPalette,
      border: rgbArray(border),
      borderAlpha: landIsLight ? 0.5 : 0.34,
      graticule: rgbArray(graticule),
      graticuleAlpha: oceanIsLight ? 0.16 : 0.075,
      selection: rgbArray(accent),
      hover: rgbArray(hover),
      marker: rgbArray(text),
      markerAccent: rgbArray(accent),
      label: rgbArray(text),
      atmosphere: rgbArray(atmosphere),
      atmosphereAlt: rgbArray(atmosphereAlt),
      rim: rgbArray(rim),
      specular: rgbArray(specular)
    };
  }

  function getGlobeTheme() {
    if (!cachedGlobeTheme) cachedGlobeTheme = makeGlobePalette(state.colors);
    return cachedGlobeTheme;
  }

  function addGlobeListener(listener) {
    if (typeof listener !== "function") return;
    globeListeners.push(listener);
    lastGlobeKey = globeStateKey();
    listener(getGlobeTheme(), state);
  }

  function globeStateKey() {
    const c = state.colors;
    return [state.basePreset, c.background, c.text, c.accent, c.ocean, c.land].join("|");
  }

  function notifyGlobe() {
    const nextKey = globeStateKey();
    if (nextKey === lastGlobeKey) return;
    lastGlobeKey = nextKey;
    window.clearTimeout(notifyTimer);
    notifyTimer = window.setTimeout(() => {
      const theme = getGlobeTheme();
      globeListeners.forEach((listener) => {
        try {
          listener(theme, state);
        } catch (error) {
          console.warn("ROAM: globe theme listener failed", error);
        }
      });
    }, 80);
  }

  /* ---------- theme application ---------- */

  function applyTheme() {
    const root = document.documentElement;
    const c = state.colors;
    const dark = isDarkColor(c.background);
    const text = c.text;
    const accent = c.accent;
    const ocean = c.ocean;
    const sidebar = c.sidebar;
    const background = c.background;

    const deep = dark ? mix(background, "#000000", 0.36) : mix(background, "#ffffff", 0.38);
    const panel = mix(background, text, dark ? 0.06 : 0.04);
    const panelDeep = dark ? mix(panel, "#000000", 0.14) : mix(panel, "#ffffff", 0.16);
    const textSoft = mix(text, background, dark ? 0.15 : 0.12);
    const textDim = rgba(text, dark ? 0.68 : 0.7);
    const textFaint = rgba(text, dark ? 0.46 : 0.52);
    const line = rgba(text, dark ? 0.12 : 0.15);
    const lineStrong = rgba(text, dark ? 0.24 : 0.3);
    const accentSoft = mix(accent, text, 0.38);
    const accentWash = rgba(accent, dark ? 0.14 : 0.1);
    const mint = dark ? mix("#9bd9c3", accent, 0.22) : "#2f7d69";
    const gold = dark ? "#dfc389" : "#8a6a2f";
    const glowColor = dark ? mix(ocean, accent, 0.3) : mix(ocean, "#ffffff", 0.35);
    const panelRGBA = (alpha) => {
      const [red, green, blue] = hexToRgb(panel);
      return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    };

    const set = (name, value) => root.style.setProperty(name, value);

    set("--bg", background);
    set("--bg-deep", deep);
    set("--panel", panel);
    set("--panel-solid", panel);
    set("--paper", text);
    set("--paper-soft", textSoft);
    set("--paper-dim", textDim);
    set("--paper-faint", textFaint);
    set("--line", line);
    set("--line-strong", lineStrong);
    set("--accent", accent);
    set("--accent-soft", accentSoft);
    set("--accent-wash", accentWash);
    set("--on-accent", contrastInk(accent));
    set("--mint", mint);
    set("--gold", gold);

    set("--page-bg",
      `radial-gradient(ellipse 80% 85% at 76% 48%, ${rgba(glowColor, dark ? 0.26 : 0.14)}, transparent 62%),` +
      `radial-gradient(ellipse 55% 48% at 12% 104%, ${rgba(accent, dark ? 0.12 : 0.08)}, transparent 70%),` +
      `linear-gradient(140deg, ${background} 0%, ${deep} 55%, ${background} 100%)`
    );
    set("--rail-bg",
      `radial-gradient(ellipse 90% 60% at 0% 100%, ${rgba(accent, dark ? 0.1 : 0.07)}, transparent 65%),` +
      `linear-gradient(180deg, ${sidebar} 0%, ${mix(sidebar, dark ? "#000000" : "#ffffff", 0.16)} 100%)`
    );
    set("--topbar-bg", rgba(mix(background, sidebar, 0.4), dark ? 0.58 : 0.84));
    set("--stage-bg",
      `radial-gradient(ellipse 45% 50% at 58% 47%, ${rgba(glowColor, dark ? 0.22 : 0.16)}, transparent 70%),` +
      `linear-gradient(160deg, ${mix(background, ocean, 0.08)} 0%, ${mix(background, sidebar, 0.18)} 100%)`
    );
    set("--stage-overlay",
      `linear-gradient(90deg, ${rgba(background, dark ? 0.62 : 0.3)}, transparent 26%),` +
      `radial-gradient(ellipse 80% 65% at 54% 60%, transparent 42%, ${rgba(deep, dark ? 0.64 : 0.2)} 100%)`
    );
    set("--halo-bg",
      `radial-gradient(circle, ${rgba(glowColor, dark ? 0.3 : 0.2)} 0%, ${rgba(ocean, 0.1)} 42%, transparent 68%)`
    );
    set("--grid-line", rgba(text, dark ? 0.08 : 0.07));
    set("--orbit-line", rgba(text, dark ? 0.12 : 0.14));
    set("--orbit-line-soft", rgba(text, dark ? 0.08 : 0.09));
    set("--orbit-accent", rgba(accent, dark ? 0.1 : 0.14));
    set("--ambient-opacity", dark ? "0.65" : "0.24");
    set("--grain-opacity", dark ? "0.055" : "0.04");
    set("--input-bg", rgba(text, dark ? 0.055 : 0.045));
    set("--input-bg-focus", rgba(text, dark ? 0.09 : 0.075));
    set("--surface-bg", rgba(text, dark ? 0.045 : 0.04));
    set("--control-bg", panelRGBA(dark ? 0.6 : 0.8));
    set("--overlay-bg", panelRGBA(dark ? 0.86 : 0.9));
    set("--dropdown-bg", panelRGBA(0.98));
    set("--tooltip-bg", panelRGBA(0.96));
    set("--toast-bg", panelRGBA(0.97));
    set("--dock-bg", rgba(sidebar, 0.93));
    set("--backdrop-bg", dark ? rgba(deep, 0.68) : rgba(text, 0.36));
    set("--drawer-bg",
      `radial-gradient(ellipse 80% 40% at 100% 0%, ${rgba(accent, dark ? 0.14 : 0.1)}, transparent 65%),` +
      `linear-gradient(180deg, ${panel} 0%, ${panelDeep} 100%)`
    );
    set("--modal-bg",
      `radial-gradient(ellipse 80% 60% at 100% 0%, ${rgba(accent, dark ? 0.15 : 0.11)}, transparent 64%),` +
      `linear-gradient(160deg, ${panel} 0%, ${deep} 100%)`
    );
    set("--text-scale", String(FONT_STEPS[state.font] || 1));

    root.dataset.theme = state.preset;
    root.dataset.colorMode = dark ? "dark" : "light";
    root.dataset.fontScale = state.font;
    root.style.setProperty("color-scheme", dark ? "dark" : "light");

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", background);

    cachedGlobeTheme = null;
    updateControls();
    notifyGlobe();
  }

  /* ---------- panel controls ---------- */

  function updateControls() {
    document.querySelectorAll("[data-preset]").forEach((button) => {
      const active = button.dataset.preset === state.preset;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-font]").forEach((button) => {
      const active = button.dataset.font === state.font;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    COLOR_KEYS.forEach((key) => {
      const input = document.getElementById(`color-${key}`);
      const value = document.getElementById(`color-${key}-value`);
      if (input) input.value = normalizeHex(state.colors[key], "#06100d");
      if (value) value.textContent = normalizeHex(state.colors[key], "#06100d");
    });

    const presetName = document.getElementById("appearancePresetName");
    if (presetName) {
      const key = state.preset === "custom" ? "appearance.preset.custom" : `appearance.preset.${state.preset}`;
      const fallback = state.preset === "custom"
        ? "Custom"
        : state.preset.charAt(0).toUpperCase() + state.preset.slice(1);
      presetName.textContent = window.ROAM_I18N ? window.ROAM_I18N.t(key) : fallback;
    }
  }

  function setPreset(name) {
    if (!PRESETS[name]) return;
    state.basePreset = name;
    state.preset = name;
    state.colors = colorsFromPreset(name);
    applyTheme();
    saveState();
  }

  function setColor(key, value) {
    if (!COLOR_KEYS.includes(key)) return;
    state.colors[key] = normalizeHex(value, state.colors[key]);
    state.preset = findPreset(state.colors);
    if (state.preset !== "custom") state.basePreset = state.preset;
    applyTheme();
    saveState();
  }

  function setFont(step) {
    if (!Object.prototype.hasOwnProperty.call(FONT_STEPS, step)) return;
    state.font = step;
    applyTheme();
    saveState();
  }

  function resetColors() {
    const basePreset = PRESETS[state.basePreset] ? state.basePreset : "field";
    state.basePreset = basePreset;
    state.preset = basePreset;
    state.colors = colorsFromPreset(basePreset);
    applyTheme();
    saveState();
  }

  function resetAll() {
    state = defaultState();
    applyTheme();
    saveState();
  }

  function refreshLabels() {
    updateControls();
  }

  /* ---------- bindings + boot ---------- */

  function bind() {
    document.querySelectorAll("[data-preset]").forEach((button) => {
      button.addEventListener("click", () => setPreset(button.dataset.preset));
    });

    document.querySelectorAll("[data-font]").forEach((button) => {
      button.addEventListener("click", () => setFont(button.dataset.font));
    });

    COLOR_KEYS.forEach((key) => {
      const input = document.getElementById(`color-${key}`);
      if (!input) return;
      input.addEventListener("input", () => setColor(key, input.value));
      input.addEventListener("change", () => setColor(key, input.value));
    });

    const resetColorsButton = document.getElementById("resetColors");
    if (resetColorsButton) resetColorsButton.addEventListener("click", resetColors);
    const resetAllButton = document.getElementById("resetAppearance");
    if (resetAllButton) resetAllButton.addEventListener("click", resetAll);
  }

  function init() {
    bind();
    applyTheme();
  }

  window.ROAM_THEME = {
    getState: () => ({ ...state, colors: { ...state.colors } }),
    getGlobeTheme,
    addGlobeListener,
    setPreset,
    setFont,
    resetColors,
    resetAll,
    refreshLabels
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
