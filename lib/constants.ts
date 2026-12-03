// Brand identity: compile-time constants, not admin-editable. Everything that
// used to live alongside these in the old lib/data.ts `site` object (contact
// info, social links, live stream URL, breaking news) is now admin-editable
// and lives in the database instead, see lib/settings.ts.
export const SITE_NAME = "YokoYoko TV & Radio";
// Legal entity shown in the footer copyright line (the station brand stays SITE_NAME).
export const COMPANY_LEGAL_NAME = "YokoYoko Media Limited";
export const SITE_SHORT_NAME = "YokoYoko";
export const SITE_TAGLINE = "REAL PEOPLE. REAL STORIES. REAL IMPACT.";
export const SITE_DESCRIPTION =
  "YokoYoko TV & Radio is a live streaming station broadcasting podcasts, news, and entertainment programming around the clock.";

export const FOUNDATION_NAME = "YokoYoko TV Foundation";

export const SETTINGS_ID = "singleton";

// Canonical origin, used for metadataBase, sitemap.xml, robots.txt, and JSON-LD.
export const SITE_URL = "https://www.yokoyoko.tv";
