import es from "./es";

// Latin American Spanish: the Spanish text with the wording that differs from Spain.
const swaps = [
  ["vídeos", "videos"], ["vídeo", "video"], ["Vídeo", "Video"], ["ordenador", "computadora"],
  ["me gusta", "likes"], ["icono", "ícono"],
];
const lat = (v) =>
  typeof v === "string"
    ? swaps.reduce((s, [a, b]) => s.replaceAll(a, b), v)
    : Array.isArray(v)
    ? v.map(lat)
    : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, lat(x)]))
    : v;

const dict = {
  ...lat(es),
  metaTitle: "Exportar comentarios y chat en vivo de YouTube – CSV, Excel",
  metaDesc: "Extensión gratuita de Chrome: exporta comentarios, respuestas, publicaciones de la comunidad y chat en vivo de YouTube a CSV, Excel, JSON, HTML o TXT. Sin registro.",
  cta: "Agregar a Chrome",
  badges: ["Gratis", "Sin iniciar sesión", "Funciona en tu navegador"],
};
export default dict;
