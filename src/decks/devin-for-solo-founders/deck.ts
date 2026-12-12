import { speakers, speakerColor } from "../../brand/speakers";
import { holdingCoverSlide } from "../kit/talk";
import type { Deck, SlideDefinition } from "../types";
import { josueSlide, josueSlideMeta } from "./JosueSlide";

/**
 * «Devin for Solo Founders», de Josué López: la presentación de
 * devin.byjosue.dev, tal cual, con sus 12 slides, notas y tiempos.
 * Antes va la portada de espera compartida (00).
 */
const outline: Omit<SlideDefinition, "component" | "speakerNotes" | "kicker">[] = [
  {
    slug: "portada",
    title: "Devin for Solo Founders",
    guide: {
      intro: "Cómo construir producto solo usando a Devin como equipo: de pedir código a delegar responsabilidades completas.",
      takeaway: "Más adelante vas a ver tres demos grabadas de Devin trabajando.",
    },
  },
  {
    slug: "josue-lopez",
    title: "Josué López",
    guide: {
      intro: "Construye con IA y lleva a otros consigo, desde El Salvador.",
      sections: [
        { title: "Ai Labs", body: "Campus Leader en la UEES." },
        { title: "Nawtiva", body: "Co-founder y CTO. Usa Devin a diario." },
        { title: "IEEE UEES", body: "Fundador y presidente de la Rama." },
        { title: "Rush Academy", body: "Business & Pro Relations." },
      ],
    },
  },
  {
    slug: "cinco-roles",
    title: "Cinco roles. Una sola persona.",
    guide: {
      intro: "Producto, ventas, soporte, QA e ingeniería caen en la misma persona, y esa persona es el límite de velocidad del negocio.",
      takeaway: "Un copiloto acelera el tecleo, pero sigues atado a la pantalla.",
    },
  },
  {
    slug: "de-copiloto-a-ingeniero",
    title: "De copiloto a ingeniero autónomo",
    guide: {
      intro: "El copiloto vive en tu editor y espera tu siguiente prompt. Devin trabaja en su propia microVM en la nube, con shell, editor y navegador.",
      takeaway: "La tarea sigue aunque cierres la laptop.",
    },
  },
  {
    slug: "cuatro-puestos",
    title: "4 puestos que cubres con Devin",
    guide: {
      intro: "Cuatro puestos que normalmente contratarías y que hoy cubres con Devin: responsabilidades completas, no features sueltas.",
      sections: [
        { title: "Equipo siempre activo", body: "Devin Bots." },
        { title: "Manos en paralelo", body: "MicroVMs y Multi-Devin." },
        { title: "QA y Code Review", body: "Computer Use y Devin Review." },
        { title: "Manual técnico vivo", body: "Memory, Skills y Automations." },
      ],
    },
  },
  {
    slug: "equipo-siempre-activo",
    title: "Tu equipo siempre activo",
    guide: {
      intro: "Los Devin Bots reciben un objetivo continuo, no una tarea suelta. Cada uno tiene identidad y memoria propia, y te habla por Web, Slack o iMessage.",
      takeaway: "La bandeja Needs you solo te muestra lo que necesita tu decisión.",
    },
  },
  {
    slug: "manos-en-paralelo",
    title: "Manos en paralelo",
    guide: {
      intro: "Un Devin coordinador divide el trabajo y delega a varios Devins, cada uno en su propia VM con contexto limpio: Linux, Windows o macOS.",
      takeaway: "Con /handoff, lo que empezaste en local sigue en la nube sin ti.",
    },
  },
  {
    slug: "qa-y-review",
    title: "QA y review sin que tú seas el freno",
    guide: {
      intro: "Computer Use levanta tu app, la prueba con mouse y teclado y te entrega un video editado. Devin Review agrupa el diff por lógica y marca bugs probables.",
      takeaway: "Autofix corrige sus hallazgos y lo que falla en CI. Tú solo apruebas.",
    },
  },
  {
    slug: "manual-tecnico",
    title: "Tu manual técnico que no se olvida",
    guide: {
      intro: "Lo que Devin aprende queda escrito y se mantiene solo.",
      sections: [
        { title: "Memory + Dreaming", body: "Aprendizajes en Markdown que se consolidan solos cada noche." },
        { title: "Skills", body: "Procesos repetibles en SKILL.md, un estándar abierto." },
        { title: "Automations + Devin Oncall", body: "Alertas y bugs investigados solos hasta abrir un PR." },
      ],
    },
  },
  {
    slug: "demos",
    title: "3 demos grabadas con Devin",
    guide: {
      intro: "Tres demos grabadas, narradas en vivo: DeepWiki, Devin Review + Autofix y Computer Use.",
      sections: [
        { title: "DeepWiki", body: "Wiki autogenerada, arquitectura y citas al código." },
        { title: "Devin Review + Autofix", body: "Detección de bugs en un PR y corrección automática." },
        { title: "Computer Use", body: "Sesión en la nube, prueba visual y grabación." },
      ],
    },
  },
  {
    slug: "un-dia-real",
    title: "Un día real como Solo Founder",
    guide: {
      intro: "Un bug entra por Slack, una Automation abre sesión en una microVM, Computer Use lo prueba y lo graba, y el PR queda listo para merge mientras tú sigues en reuniones.",
    },
  },
  {
    slug: "preguntas",
    title: "No necesitas un equipo de 10 personas para operar como uno.",
    guide: {
      intro: "Necesitas delegar responsabilidades, no solo prompts.",
      takeaway: "La presentación está en devin.byjosue.dev.",
    },
  },
];

const speaker = speakers.josue;

export const devinForSoloFoundersDeck: Deck = {
  slug: "devin-for-solo-founders",
  title: "Devin for Solo Founders",
  description: "De pedir código a delegar responsabilidades: cómo un solo founder cubre cuatro puestos con Devin, con tres demos grabadas.",
  category: "Solo founders",
  duration: "12 min",
  accent: speakerColor(speaker),
  speaker,
  firstSlideNumber: 0,
  slides: [
    holdingCoverSlide,
    ...outline.map((slide, index): SlideDefinition => {
      const meta = josueSlideMeta[index];
      return {
        ...slide,
        kicker: meta.time,
        component: josueSlide(index + 1),
        speakerNotes: { script: meta.notes.join(" "), timing: meta.time, cues: meta.notes },
      };
    }),
  ],
};
