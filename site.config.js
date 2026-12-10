const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Comment Exporter for YouTube",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, ""),
  // Chrome Web Store listing. Override with NEXT_PUBLIC_STORE_URL if it ever changes.
  storeUrl: process.env.NEXT_PUBLIC_STORE_URL || "https://chromewebstore.google.com/detail/comment-exporter-for-yout/iadkiocjplpgmkaenlcndhepjcakfidb",
  version: "1.1.0",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  privacyUpdated: "2026-12-11",
};
