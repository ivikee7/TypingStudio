/* TypingStudio — Centralized Runtime Configuration (static-host equivalent of .env)
 * Edit values here and push to GitHub Pages — no build step required.
 */
window.KP_CONFIG = {
  // App Identity
  APP_NAME: "TypingStudio",

  // Analytics: Google Tag Manager container ID (leave "" to disable)
  GTM_ID: "GTM-KMX2Q6DV",

  // Defaults & Limits
  DEFAULT_DAILY_GOAL_MIN: 30,
  MAX_CUSTOM_DURATION_SEC: 3600,
  HISTORY_LIMIT: 500,

  // Optional public CORS-friendly content feeds (auto-fallback to offline packs)
  LIVE_API: {
    QUOTE_URL: "https://dummyjson.com/quotes/random",
    WIKI_SUMMARY_URL: "https://en.wikipedia.org/api/rest_v1/page/random/summary",
    TIMEOUT_MS: 6000
  },

  // Feature flags
  FEATURES: {
    GTM_ENABLED: true,
    LIVE_FEEDS: true
  }
};
