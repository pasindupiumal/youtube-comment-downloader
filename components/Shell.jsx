import { site } from "../site.config";
import { locales, getDictionary, getLocale, path } from "../i18n";

export default function Shell({ code, page, children }) {
  const t = getDictionary(code);
  const home = path(code, "home");
  return (
    <>
      <header className="top">
        <a className="brand" href={home}>
          <img src="/icon-128.png" alt="" width="32" height="32" />
          <span>Comment <b>Exporter</b></span>
        </a>
        <nav>
          <a className="hide-sm" href={`${home}#how`}>{t.nav.how}</a>
          <a className="hide-sm" href={`${home}#features`}>{t.nav.features}</a>
          <a className="hide-sm" href={`${home}#faq`}>{t.nav.faq}</a>
          <details className="lang">
            <summary>{getLocale(code).label}</summary>
            <ul>
              {locales.map((l) => (
                <li key={l.code}>
                  <a href={path(l.code, page)} hrefLang={l.hreflang} lang={l.hreflang} aria-current={l.code === code ? "true" : undefined}>{l.label}</a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <p><a href={path(code, "privacy")}>{t.nav.privacy}</a>
          {site.contactEmail && <> · <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></>}</p>
        <p className="muted">{t.disclaimer}</p>
      </footer>
    </>
  );
}
