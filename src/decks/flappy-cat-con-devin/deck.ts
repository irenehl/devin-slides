import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";
import {
  AsiArrancaSlide,
  CierreSlide,
  DemoVideoSlide,
  ElJuegoSlide,
  ElPromptSlide,
  LaIdeaSlide,
  TestsSlide,
  TrabajandoSlide,
} from "./Slides";

/**
 * «Flappy Cat nativo con Devin», de Saúl Calderón.
 * Deck visual: capturas de la sesión + frames de los clips.
 * 10 slides de charla (portada → speaker → 7 outline → cierre).
 */
export const flappyCatConDevinDeck = defineTalk({
  slug: "flappy-cat-con-devin",
  title: "Flappy Cat nativo con Devin",
  description:
    "Cómo pedirle a Devin un juego iOS completo: SwiftUI + SpriteKit, Simulador, capturas y un repo en GitHub… en ~9m25s de sesión.",
  topic: "iOS con Devin",
  speaker: speakers.saul,
  cover: "portal",
  highlight: "con Devin",
  subtitle: "Del prompt al Simulador: un Flappy Cat nativo, sin dependencias de terceros.",
  duration: "10 min",
  about:
    "Product Engineer en El Salvador. Construyo con agentes de IA y organizo eventos de comunidad de developers en San Salvador.",
  closingComponent: CierreSlide,
  openingQuestion: {
    id: "flappy-cat-experiencia-ios",
    prompt: "¿Alguna vez pediste a Devin (u otro agente) que arme una app nativa?",
    type: "single",
    options: [
      { id: "si-ios", label: "Sí, una app iOS/macOS" },
      { id: "si-otra", label: "Sí, pero en otra plataforma" },
      { id: "no-todavia", label: "Todavía no" },
      { id: "hoy", label: "Hoy es el día" },
    ],
  },
  outline: [
    {
      slug: "la-idea",
      title: "Un Flappy Cat nativo, con el tutorial de iOS de Devin",
      kicker: "La idea · 0:45",
      component: LaIdeaSlide,
      guide: {
        intro: "Flappy Cat nativo en SwiftUI + SpriteKit, siguiendo el tutorial de iOS de Devin en una VM macOS.",
        takeaway: "Tutorial: https://docs.devin.ai/tutorial-library/ios-app",
      },
      speakerNotes: { script: "Una frase de contexto y pasá a la captura.", timing: "0:45" },
    },
    {
      slug: "asi-arranca",
      title: "Así arranca: macOS + el prompt",
      kicker: "Así arranca · 1:15",
      component: AsiArrancaSlide,
      guide: {
        intro: "La sesión macOS con el prompt pegado: chat, logo de Apple y el panel Computer / iOS Simulator.",
        sections: [
          { title: "1 Chat con Devin", body: "El prompt ya está en la columna izquierda." },
          { title: "2 Sesión macOS", body: "El logo de Apple junto al título marca la plataforma." },
          { title: "3 Simulador y computadora", body: "Computer, iOS Simulator, Progress y Files a la derecha." },
        ],
      },
      speakerNotes: {
        script: "Señalá los tres callouts en la captura. Devin ya dice que chequea Xcode y el Simulador.",
        timing: "1:15",
      },
    },
    {
      slug: "el-prompt",
      title: "El prompt",
      kicker: "El prompt · 1:15",
      component: ElPromptSlide,
      guide: {
        intro: "El brief: stack concreto, reglas del juego y cómo se prueba y entrega.",
      },
      speakerNotes: {
        script: "El texto del prompt está a la izquierda; la captura del chat a la derecha.",
        timing: "1:15",
      },
    },
    {
      slug: "trabajando",
      title: "Devin trabajando",
      kicker: "Devin trabajando · 1:45",
      component: TrabajandoSlide,
      guide: {
        intro: "Secuencia: entorno + Simulador → tool calls → juego corriendo. ~9m25s, +1822 líneas, 0 deps.",
      },
      speakerNotes: {
        script: "Recorré las tres capturas. Repetí ~9m25s.",
        timing: "1:45",
      },
    },
    {
      slug: "el-juego",
      title: "Entre postes y Game Over",
      kicker: "El juego · 1:00",
      component: ElJuegoSlide,
      guide: {
        intro: "Frames del clip: el gato entre scratching posts y la pantalla de Game Over con Best 5.",
      },
      speakerNotes: { script: "Dejá que se vea el mid-flight y el Game Over.", timing: "1:00" },
    },
    {
      slug: "las-pruebas",
      title: "6 passed · 0 failed",
      kicker: "Las pruebas · 1:00",
      component: TestsSlide,
      guide: {
        intro: "El panel de Flappy Cat Gameplay Test: seis checks en verde sobre el iPhone Simulator.",
      },
      speakerNotes: { script: "Enfatizá que Devin también dejó las pruebas pasando.", timing: "1:00" },
    },
    {
      slug: "demo",
      title: "Demo en video",
      kicker: "Demo · 1:45",
      component: DemoVideoSlide,
      guide: {
        intro: "Dos clips en loop: el proceso en Devin y el gameplay con los tests.",
      },
      speakerNotes: { script: "Dejá correr los videos unos segundos.", timing: "1:45" },
    },
  ],
});
