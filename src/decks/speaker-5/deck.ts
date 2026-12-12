import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

/**
 * Charla 5 de la agenda. PLACEHOLDER: el título, el tema y las slides
 * son de ejemplo hasta que el speaker suba su charla. Las slides sin
 * `component` se muestran como borrador (ver src/decks/tu-charla para el kit).
 */
export const speaker5Deck = defineTalk({
  slug: "speaker-5",
  title: "Devin en el equipo: lo que cambió",
  description: "Qué cambió en la forma de trabajar del equipo: quién delega, cómo se revisa y qué rituales nuevos aparecieron.",
  topic: "Cultura de equipo",
  speaker: speakers.speaker5,
  cover: "wall",
  highlight: "lo que cambió",
  subtitle: "Roles, reviews y rituales después de sumar un ingeniero con IA.",
  about: "Bio por confirmar: dos o tres líneas sobre quién sos y qué hacés con Devin.",
  openingQuestion: {
    id: "speaker-5-equipo",
    prompt: "¿Cuántas personas de tu equipo usan Devin?",
    type: "single",
    options: [
      { id: "todos", label: "Todo el equipo" },
      { id: "algunos", label: "Algunas" },
      { id: "yo", label: "Solo yo" },
      { id: "nadie", label: "Nadie todavía" },
    ],
  },
  outline: [
    {
      slug: "el-equipo",
      title: "El equipo",
      kicker: "El equipo · 3:00",
      guide: { intro: "Quiénes somos y cómo trabajábamos antes." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "quien-delega",
      title: "Quién delega qué",
      kicker: "Quién delega qué · 3:00",
      guide: { intro: "Cómo decidimos qué tareas van a Devin." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "reviews",
      title: "Reviews y confianza",
      kicker: "Reviews y confianza · 4:00",
      guide: { intro: "Cómo revisamos y cuándo confiamos." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "4:00" },
    },
    {
      slug: "rituales",
      title: "Rituales nuevos",
      kicker: "Rituales nuevos · 2:00",
      guide: { intro: "Lo que agregamos a la semana del equipo." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "2:00" },
    },
  ],
});
