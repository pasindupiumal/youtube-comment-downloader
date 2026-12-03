import { site } from "../site.config";
import { locales, path } from "../i18n";

export const dynamic = "force-static";

export default function sitemap() {
  return ["home", "privacy"].flatMap((page) =>
    locales.map((l) => ({
      url: site.url + path(l.code, page),
      lastModified: site.privacyUpdated,
      changeFrequency: "monthly",
      priority: page === "home" ? 1 : 0.4,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x.hreflang, site.url + path(x.code, page)])) },
    }))
  );
}
