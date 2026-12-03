const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Comment Exporter for YouTube",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, ""),
  storeUrl: process.env.NEXT_PUBLIC_STORE_URL || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  privacyUpdated: "2026-12-04",
};
