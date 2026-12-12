import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

/**
 * Charla 2 de la agenda. PLACEHOLDER: el título, el tema y las slides
 * son de ejemplo hasta que el speaker suba su charla. Las slides sin
 * `component` se muestran como borrador (ver src/decks/tu-charla para el kit).
 */
export const speaker2Deck = defineTalk({
  slug: "speaker-2",
  title: "Tests que se escriben solos",
  description: "Delegar pruebas en un código heredado: qué funcionó, qué no y cómo lo medimos.",
  topic: "Calidad y testing",
  speaker: speakers.speaker2,
  cover: "stack",
  highlight: "se escriben solos",
  subtitle: "Cómo usamos a Devin para subir la cobertura sin frenar al equipo.",
  about: "Bio por confirmar: dos o tres líneas sobre quién sos y qué hacés con Devin.",
  openingQuestion: {
    id: "speaker-2-cobertura",
    prompt: "¿Cuánta cobertura tiene tu proyecto?",
    type: "single",
    options: [
      { id: "baja", label: "Menos del 40 %" },
      { id: "media", label: "Entre 40 y 80 %" },
      { id: "alta", label: "Más del 80 %" },
      { id: "nose", label: "Ni idea" },
    ],
  },
  outline: [
    {
      slug: "punto-de-partida",
      title: "El punto de partida",
      kicker: "El punto de partida · 3:00",
      guide: { intro: "La cobertura y el código heredado con el que empezamos." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "la-estrategia",
      title: "La estrategia",
      kicker: "La estrategia · 3:00",
      guide: { intro: "Cómo repartimos los módulos y qué le pedimos a Devin." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "demo",
      title: "Demo: una sesión real",
      kicker: "Demo: una sesión real · 4:00",
      guide: { intro: "Una tarea de pruebas de principio a fin." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "4:00" },
    },
    {
      slug: "resultados",
      title: "Los resultados",
      kicker: "Los resultados · 2:00",
      guide: { intro: "Qué cambió en la cobertura y en el tiempo de review." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "2:00" },
    },
  ],
});
