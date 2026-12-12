import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

/**
 * Charla 1 de la agenda. PLACEHOLDER: el título, el tema y las slides
 * son de ejemplo hasta que el speaker suba su charla. Las slides sin
 * `component` se muestran como borrador (ver src/decks/tu-charla para el kit).
 */
export const speaker1Deck = defineTalk({
  slug: "speaker-1",
  title: "Mi primer pull request con Devin",
  description: "De la primera tarea delegada al primer merge: cómo escribir el pedido, revisar el resultado y ajustar.",
  topic: "Primeros pasos",
  speaker: speakers.speaker1,
  cover: "portal",
  highlight: "con Devin",
  subtitle: "Qué le pedí, qué me devolvió y qué cambiaría la próxima vez.",
  about: "Bio por confirmar: dos o tres líneas sobre quién sos y qué hacés con Devin.",
  openingQuestion: {
    id: "speaker-1-delegaste",
    prompt: "¿Ya delegaste una tarea completa?",
    type: "single",
    options: [
      { id: "si", label: "Sí, varias" },
      { id: "una", label: "Una vez" },
      { id: "no", label: "Todavía no" },
    ],
  },
  outline: [
    {
      slug: "el-contexto",
      title: "El contexto",
      kicker: "El contexto · 3:00",
      guide: { intro: "Dónde estábamos antes de delegar la primera tarea." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "el-pedido",
      title: "Cómo escribí el pedido",
      kicker: "Cómo escribí el pedido · 3:00",
      guide: { intro: "El prompt, el repositorio y lo que le dije a Devin." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "la-revision",
      title: "Revisar como en cualquier PR",
      kicker: "Revisar como en cualquier PR · 4:00",
      guide: { intro: "Qué miré en el código y qué le pedí que corrigiera." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "4:00" },
    },
    {
      slug: "lo-que-aprendi",
      title: "Lo que aprendí",
      kicker: "Lo que aprendí · 2:00",
      guide: { intro: "Tres cosas que haría distinto la próxima vez." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "2:00" },
    },
  ],
});
