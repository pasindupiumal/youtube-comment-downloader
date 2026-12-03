import Shell from "./Shell";
import { site } from "../site.config";
import { getDictionary, getLocale, path } from "../i18n";

export default function Privacy({ code }) {
  const t = getDictionary(code);
  const p = t.privacy;
  const date = new Intl.DateTimeFormat(getLocale(code).hreflang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(site.privacyUpdated));
  return (
    <Shell code={code} page="privacy">
      <article className="narrow doc">
        <h1>{p.title}</h1>
        <p className="muted">{p.updated}: {date}</p>
        <p>{p.intro}</p>
        {p.sections.map(([h, body]) => <section key={h}><h2>{h}</h2><p>{body}</p></section>)}
        <section>
          <h2>{p.contact}</h2>
          <p>{site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : p.contactFallback}</p>
        </section>
        {code !== "en" && <p className="muted">{p.prevails} <a href={path("en", "privacy")}>English</a></p>}
      </article>
    </Shell>
  );
}
