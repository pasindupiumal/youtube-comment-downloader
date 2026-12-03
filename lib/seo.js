import { site } from "../site.config";
import { locales, getDictionary, path } from "../i18n";

export function buildMetadata(code, page) {
  const t = getDictionary(code);
  const isPrivacy = page === "privacy";
  const title = isPrivacy ? `${t.privacy.title} – ${site.name}` : t.metaTitle;
  const description = isPrivacy ? t.privacy.metaDesc : t.metaDesc;
  const url = path(code, page);
  const languages = Object.fromEntries(locales.map((l) => [l.hreflang, path(l.code, page)]));
  languages["x-default"] = path("en", page);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title, description, url, siteName: site.name, type: "website",
      locale: locales.find((l) => l.code === code).og,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    icons: { icon: "/icon-32.png", apple: "/icon-128.png" },
  };
}
