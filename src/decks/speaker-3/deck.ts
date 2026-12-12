import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

/**
 * Charla 3 de la agenda. PLACEHOLDER: el título, el tema y las slides
 * son de ejemplo hasta que el speaker suba su charla. Las slides sin
 * `component` se muestran como borrador (ver src/decks/tu-charla para el kit).
 */
export const speaker3Deck = defineTalk({
  slug: "speaker-3",
  title: "Playbooks: enseñale a Devin cómo trabajás",
  description: "Cómo convertimos las reglas no escritas del equipo en knowledge y playbooks reutilizables.",
  topic: "Knowledge y playbooks",
  speaker: speakers.speaker3,
  cover: "peek",
  highlight: "cómo trabajás",
  subtitle: "Del conocimiento del equipo a instrucciones que Devin reutiliza.",
  about: "Bio por confirmar: dos o tres líneas sobre quién sos y qué hacés con Devin.",
  openingQuestion: {
    id: "speaker-3-documentado",
    prompt: "¿Tu equipo tiene sus prácticas por escrito?",
    type: "single",
    options: [
      { id: "todo", label: "Casi todo" },
      { id: "algo", label: "Algunas" },
      { id: "nada", label: "Viven en la cabeza de alguien" },
    ],
  },
  outline: [
    {
      slug: "reglas-no-escritas",
      title: "Las reglas no escritas",
      kicker: "Las reglas no escritas · 3:00",
      guide: { intro: "Lo que todo el equipo sabe pero nadie documentó." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "knowledge",
      title: "Knowledge",
      kicker: "Knowledge · 3:00",
      guide: { intro: "Qué guardamos y cómo lo mantenemos al día." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "3:00" },
    },
    {
      slug: "un-playbook",
      title: "Anatomía de un playbook",
      kicker: "Anatomía de un playbook · 4:00",
      guide: { intro: "Un playbook real, paso por paso." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "4:00" },
    },
    {
      slug: "antes-y-despues",
      title: "Antes y después",
      kicker: "Antes y después · 2:00",
      guide: { intro: "Cómo cambiaron las tareas que delegamos." },
      speakerNotes: { script: "Borrador: reemplazá esta slide con tu contenido.", timing: "2:00" },
    },
  ],
});
