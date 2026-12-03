import en from "./en";
import de from "./de";
import es from "./es";
import es419 from "./es-419";
import ptBR from "./pt-br";
import fr from "./fr";
import nl from "./nl";
import it from "./it";
import pl from "./pl";
import ar from "./ar";

// Same 10 languages as the extension's _locales.
export const locales = [
  { code: "en", hreflang: "en", og: "en_US", label: "English", dir: "ltr", dict: en },
  { code: "de", hreflang: "de", og: "de_DE", label: "Deutsch", dir: "ltr", dict: de },
  { code: "es", hreflang: "es", og: "es_ES", label: "Español", dir: "ltr", dict: es },
  { code: "es-419", hreflang: "es-419", og: "es_LA", label: "Español (Latinoamérica)", dir: "ltr", dict: es419 },
  { code: "pt-br", hreflang: "pt-BR", og: "pt_BR", label: "Português (Brasil)", dir: "ltr", dict: ptBR },
  { code: "fr", hreflang: "fr", og: "fr_FR", label: "Français", dir: "ltr", dict: fr },
  { code: "nl", hreflang: "nl", og: "nl_NL", label: "Nederlands", dir: "ltr", dict: nl },
  { code: "it", hreflang: "it", og: "it_IT", label: "Italiano", dir: "ltr", dict: it },
  { code: "pl", hreflang: "pl", og: "pl_PL", label: "Polski", dir: "ltr", dict: pl },
  { code: "ar", hreflang: "ar", og: "ar_AR", label: "العربية", dir: "rtl", dict: ar },
];

export const getLocale = (code) => locales.find((l) => l.code === code) || locales[0];
export const getDictionary = (code) => getLocale(code).dict;

export function path(code, page) {
  const prefix = code === "en" ? "" : `/${code}`;
  return page === "privacy" ? `${prefix}/privacy/` : `${prefix}/`;
}
