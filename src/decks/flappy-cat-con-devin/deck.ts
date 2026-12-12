import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";
import { CierreSlide, DemoVideoSlide, ElPromptSlide, LaIdeaSlide, TrabajandoSlide } from "./Slides";

/**
 * «Flappy Cat nativo con Devin», de Saúl Calderón: un juego iOS
 * (SwiftUI + SpriteKit) pedido a Devin siguiendo el tutorial oficial.
 * Ocupa el turno 3 de la agenda (antes speaker-3).
 * 7 slides de charla (portada → speaker → 4 outline → cierre); la 00 de espera queda fuera del tiempo.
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
      title: "Un juego nativo de iPhone, siguiendo el tutorial de iOS de Devin",
      kicker: "La idea · 1:30",
      component: LaIdeaSlide,
      guide: {
        intro:
          "Flappy Cat nativo en SwiftUI + SpriteKit, siguiendo el tutorial de iOS de Devin. Devin corre en una VM macOS que ya trae Xcode y el Simulador.",
        sections: [
          { title: "Flappy Cat", body: "Mecánica tipo Flappy Bird con un gato kawaii dibujado en código." },
          { title: "Stack", body: "SwiftUI shell + SpriteKit vía SpriteView, sin dependencias de terceros." },
          { title: "Entrega", body: "Build en el Simulador, capturas y un repo con README." },
        ],
        takeaway: "Tutorial: https://docs.devin.ai/tutorial-library/ios-app",
      },
      speakerNotes: {
        script: "Contá la meta y mencioná el tutorial oficial. Una línea sobre la VM macOS con Xcode y Simulador.",
        timing: "1:30",
      },
    },
    {
      slug: "el-prompt",
      title: "El prompt",
      kicker: "El prompt · 2:00",
      component: ElPromptSlide,
      guide: {
        intro: "El brief pedía stack concreto, reglas del juego y cómo se prueba y entrega: xcodebuild, simctl y push a GitHub.",
        sections: [
          { title: "Stack concreto", body: "SwiftUI + SpriteKit, arte en código, sin deps." },
          { title: "Reglas del juego", body: "Tap, obstáculos, score, best score, game over, ramp, kawaii, haptics, mute." },
          { title: "Cómo se prueba y entrega", body: "Simulador, screenshots y repo nuevo con README." },
        ],
      },
      speakerNotes: {
        script: "Leé el prompt condensado. Señalá las tres etiquetas: stack, reglas, prueba y entrega.",
        timing: "2:00",
      },
    },
    {
      slug: "trabajando",
      title: "Devin trabajando",
      kicker: "Devin trabajando · 2:30",
      component: TrabajandoSlide,
      guide: {
        intro: "En ~9m25s Devin chequeó Xcode, encendió el Simulador, armó el juego (+1822 líneas, 0 deps) y dejó capturas junto a las tool calls.",
      },
      speakerNotes: {
        script: "Mostrá el juego corriendo y las tool calls. Usá siempre ~9m25s, no «diez minutos».",
        timing: "2:30",
      },
    },
    {
      slug: "demo",
      title: "Demo en video",
      kicker: "Demo · 2:30",
      component: DemoVideoSlide,
      guide: {
        intro: "Dos clips en loop: el proceso en la sesión de Devin y el gameplay en el Simulador.",
      },
      speakerNotes: {
        script: "Dejá correr los videos unos segundos. Si hay tiempo, narrá un salto y un game over.",
        timing: "2:30",
      },
    },
  ],
});
