import es from "./es";

// Latin American Spanish: only the wording that differs from Spain.
const dict = {
  ...es,
  metaTitle: "Descargar comentarios de YouTube a CSV – Gratis",
  metaDesc: "Exporta comentarios y respuestas de YouTube a CSV con autores, likes y tiempos. Extensión de Chrome gratis y sin registro.",
  heroSub: "Una extensión gratuita de Chrome que descarga los comentarios y respuestas de un video en una hoja de cálculo para Excel o Google Sheets.",
  cta: "Agregar a Chrome",
  badges: ["Gratis", "Sin iniciar sesión", "Funciona en tu navegador"],
  shotAlt: ["Tabla de comentarios de YouTube exportados con búsqueda y filtros", "Formulario de exportación para un enlace de video", "Progreso en vivo mientras se recopilan los comentarios"],
  steps: [
    ["Abre un video", "Haz clic en «Export comments» junto al número de comentarios, o en el ícono de la barra, y pega el enlace."],
    ["Inicia la exportación", "Elige si quieres incluir respuestas y sigue el progreso en vivo."],
    ["Descarga el CSV", "Busca, filtra y ordena los resultados y haz clic en «Export CSV»."],
  ],
  features: [
    ["Comentarios y respuestas", "Recopila los comentarios principales junto con sus hilos de respuestas."],
    ["Datos útiles", "Autor, canal, texto, likes, respuestas, fecha y si es el propietario o un miembro."],
    ["Búsqueda y filtros", "Encuentra comentarios por texto o autor y ordena por likes o respuestas."],
    es.features[3],
    es.features[4],
    es.features[5],
  ],
  faq: [
    es.faq[0],
    es.faq[1],
    es.faq[2],
    ["¿Puedo abrir el archivo en Excel o Google Sheets?", "Sí. El CSV está en UTF-8. Ábrelo en Excel o impórtalo en Google Sheets."],
    es.faq[4],
  ],
  privacy: {
    ...es.privacy,
    intro: "Comment Exporter for YouTube es una extensión de Chrome que exporta los comentarios de un video de YouTube a un archivo CSV.",
    sections: es.privacy.sections.map(([h, p]) => [h, p.replaceAll("vídeo", "video").replaceAll("me gusta", "likes").replaceAll("ordenador", "computadora")]),
  },
};
export default dict;
