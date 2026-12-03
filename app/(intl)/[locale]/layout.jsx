import "../../globals.css";
import { locales, getLocale } from "../../../i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter((l) => l.code !== "en").map((l) => ({ locale: l.code }));
}

export default async function Layout({ children, params }) {
  const l = getLocale((await params).locale);
  return (
    <html lang={l.hreflang} dir={l.dir}>
      <body>{children}</body>
    </html>
  );
}
