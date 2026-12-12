import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

/**
 * Charla 4 de la agenda. PLACEHOLDER: el título, el tema y las slides
 * son de ejemplo hasta que el speaker suba su charla. Las slides sin
 * `component` se muestran como borrador (ver src/decks/tu-charla para el kit).
 */
export const speaker4Deck = defineTalk({
  slug: "speaker-4",
  title: "Migraciones grandes en tareas chicas",
  description: "Cómo dividimos una migración grande en tareas pequeñas y las corrimos en paralelo con varias sesiones de Devin.",
  topic: "Migraciones",
  speaker: speakers.speaker4,
  cover: "orbit",
  highlight: "tareas chicas",
  subtitle: "Partir un cambio enorme en pull requests que Devin puede llevar en paralelo.",
  about: "Bio por confirmar: dos o tres líneas sobre quién sos y qué hacés con Devin.",
  openingQuestion: {
    id: "speaker-4-migracion",
    prompt: "¿Tenés una migración pendiente?",
    type: "single",
    options: [
      { id: "si", label: "Sí, y da miedo" },
      { id: "chica", label: "Una chica" },
      { id: "no", label: "No por ahora" },
    ],
  },
  outline: [
    {
      slug: "la-migracion",
      title: "La migración",
      kicker: "La migración · 3:00",
      guide: { intro: "Qué había que mover y por qué daba miedo." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "partir-el-trabajo",
      title: "Partir el trabajo",
      kicker: "Partir el trabajo · 3:00",
      guide: { intro: "Cómo dividimos el cambio en tareas independientes." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "en-paralelo",
      title: "Varias sesiones en paralelo",
      kicker: "Varias sesiones en paralelo · 4:00",
      guide: { intro: "Coordinar a Devin en muchas tareas al mismo tiempo." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "4:00" },
    },
    {
      slug: "lo-que-se-rompio",
      title: "Lo que se rompió",
      kicker: "Lo que se rompió · 2:00",
      guide: { intro: "Los problemas que encontramos y cómo los resolvimos." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "2:00" },
    },
  ],
});
