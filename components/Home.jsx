import Shell from "./Shell";
import { site } from "../site.config";
import { getDictionary, getLocale, path } from "../i18n";

function Cta({ t }) {
  return site.storeUrl ? (
    <a className="btn" href={site.storeUrl}>{t.cta}</a>
  ) : (
    <span className="btn off">{t.ctaSoon}</span>
  );
}

export default function Home({ code }) {
  const t = getDictionary(code);
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "SoftwareApplication", name: site.name,
      description: t.metaDesc, url: site.url + path(code, "home"), inLanguage: getLocale(code).hreflang,
      applicationCategory: "BrowserApplication", operatingSystem: "Chrome",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareVersion: site.version,
      downloadUrl: site.storeUrl, installUrl: site.storeUrl,
      screenshot: [`${site.url}/screenshots/results.png`, `${site.url}/screenshots/livechat.png`],
      featureList: t.news.map(([h]) => h),
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  return (
    <Shell code={code} page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <h1>{t.heroTitle}</h1>
        <p>{t.heroSub}</p>
        <Cta t={t} />
        <ul className="chips">{t.badges.map((b) => <li key={b}>{b}</li>)}</ul>
        <img className="shot" src="/screenshots/results.png" alt={t.shotAlt[0]} width="1280" height="800" />
      </section>
      <section id="new">
        <h2>{t.newTitle}</h2>
        <ul className="grid four">{t.news.map(([h, p]) => <li key={h} className="card"><h3>{h}</h3><p>{p}</p></li>)}</ul>
        <img className="shot mt" src="/screenshots/livechat.png" alt={t.shotAlt[3]} width="1280" height="800" loading="lazy" />
      </section>
      <section id="how">
        <h2>{t.stepsTitle}</h2>
        <ol className="grid steps">{t.steps.map(([h, p]) => <li key={h} className="card"><h3>{h}</h3><p>{p}</p></li>)}</ol>
      </section>
      <section id="features">
        <h2>{t.featuresTitle}</h2>
        <ul className="grid">{t.features.map(([h, p]) => <li key={h} className="card"><h3>{h}</h3><p>{p}</p></li>)}</ul>
        <div className="shots">
          <img className="shot" src="/screenshots/home.png" alt={t.shotAlt[1]} width="1280" height="800" loading="lazy" />
          <img className="shot" src="/screenshots/progress.png" alt={t.shotAlt[2]} width="1280" height="800" loading="lazy" />
        </div>
      </section>
      <section id="faq" className="narrow">
        <h2>{t.faqTitle}</h2>
        {t.faq.map(([q, a]) => <details key={q} className="qa"><summary>{q}</summary><p>{a}</p></details>)}
        <div className="center"><Cta t={t} /></div>
      </section>
    </Shell>
  );
}
