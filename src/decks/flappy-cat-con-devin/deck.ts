import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";
import {
  DemoVideoSlide,
  ElPromptSlide,
  ElRepoSlide,
  ElTutorialSlide,
  LaIdeaSlide,
  PreparandoSlide,
  ResultadoSlide,
  TestFlightSlide,
  TipsSlide,
  TrabajandoSlide,
} from "./Slides";

/**
 * «Flappy Cat nativo con Devin», de Saúl Calderón: un juego iOS
 * (SwiftUI + SpriteKit) pedido a Devin siguiendo el tutorial oficial.
 * Ocupa el turno 3 de la agenda (antes speaker-3).
 */
export const flappyCatConDevinDeck = defineTalk({
  slug: "flappy-cat-con-devin",
  title: "Flappy Cat nativo con Devin",
  description:
    "Cómo pedirle a Devin un juego iOS completo: SwiftUI + SpriteKit, Simulador, capturas y un repo en GitHub… en unos diez minutos de sesión.",
  topic: "iOS con Devin",
  speaker: speakers.saul,
  cover: "portal",
  highlight: "con Devin",
  subtitle: "Del prompt al Simulador: un Flappy Cat nativo, sin dependencias de terceros.",
  duration: "12 min",
  about:
    "Product Engineer en El Salvador. Construyo con agentes de IA y organizo eventos de comunidad de developers en San Salvador.",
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
      title: "Un juego nativo pedido a Devin",
      kicker: "La idea · 1:00",
      component: LaIdeaSlide,
      guide: {
        intro: "La meta: un Flappy Cat nativo en SwiftUI + SpriteKit, corrido en el Simulador y publicado en GitHub.",
        sections: [
          { title: "Flappy Cat", body: "Mecánica tipo Flappy Bird con un gato kawaii dibujado en código." },
          { title: "Stack", body: "SwiftUI shell + SpriteKit vía SpriteView, sin dependencias de terceros." },
          { title: "Entrega", body: "Build en el Simulador, capturas y un repo con README." },
        ],
      },
      speakerNotes: {
        script: "Contá por qué elegiste un juego chico pero completo: alcanza para ver build, UI y entrega.",
        timing: "1:00",
      },
    },
    {
      slug: "el-tutorial",
      title: "El tutorial oficial de iOS",
      kicker: "El tutorial · 1:00",
      component: ElTutorialSlide,
      guide: {
        intro: "La sesión sigue el tutorial «Build an iOS app with Devin» de docs.devin.ai: VM macOS, Xcode y Simulador.",
        takeaway: "Fuente: https://docs.devin.ai/tutorial-library/ios-app",
      },
      speakerNotes: {
        script: "Mencioná que el tutorial usa un Flappy Otter de ejemplo; vos pediste Flappy Cat. No inventes features: Pro/Teams, macOS VM, Computer Use opcionales.",
        timing: "1:00",
      },
    },
    {
      slug: "el-prompt",
      title: "El prompt",
      kicker: "El prompt · 1:30",
      component: ElPromptSlide,
      guide: {
        intro: "El brief pedía stack, reglas del juego, look kawaii y entregables: xcodebuild, capturas con simctl y push a GitHub.",
        sections: [
          { title: "Stack", body: "SwiftUI + SpriteKit, arte en código, sin deps." },
          { title: "Juego", body: "Tap, obstáculos, score, best score, game over, ramp de dificultad." },
          { title: "Entrega", body: "Simulador, screenshots y repo nuevo con README." },
        ],
      },
      speakerNotes: {
        script: "Leé el prompt condensado en voz alta. Enfatizá que pediste evidencia (build + capturas + repo).",
        timing: "1:30",
      },
    },
    {
      slug: "preparando",
      title: "Xcode y el Simulador",
      kicker: "Preparando el entorno · 1:00",
      component: PreparandoSlide,
      guide: {
        intro: "Devin abre la sesión, revisa que haya Xcode, crea el repo wmoralesdev/flappy-cat y enciende el iOS Simulator.",
      },
      speakerNotes: {
        script: "Mostrá las dos capturas: prompt + chequeo de entorno, y el boot del Simulador con el repo.",
        timing: "1:00",
      },
    },
    {
      slug: "trabajando",
      title: "Devin trabajando",
      kicker: "Devin trabajando · 1:30",
      component: TrabajandoSlide,
      guide: {
        intro: "En unos diez minutos Devin editó el juego, corrió xcodebuild, tomó capturas con simctl y dejó +1822 líneas.",
        takeaway: "Las tool calls se ven al lado de la pantalla de inicio del juego.",
      },
      speakerNotes: {
        script: "Señalá ContentView.swift, xcodebuild y simctl en la captura. El número +1822 y los ~9–10 minutos son de esta sesión.",
        timing: "1:30",
      },
    },
    {
      slug: "resultado",
      title: "En el Simulador",
      kicker: "El resultado · 1:00",
      component: ResultadoSlide,
      guide: {
        intro: "A los ~9m25s el juego ya mostraba el título Flappy Cat, el gato naranja y «Tap to play» en el Simulador.",
      },
      speakerNotes: {
        script: "Pausa en la captura del start screen. Recordá: el arte está dibujado en código.",
        timing: "1:00",
      },
    },
    {
      slug: "demo",
      title: "Demo en video",
      kicker: "Demo · 2:00",
      component: DemoVideoSlide,
      guide: {
        intro: "Dos clips en loop: el proceso en la sesión de Devin y el gameplay en el Simulador.",
      },
      speakerNotes: {
        script: "Dejá correr los videos unos segundos. Si hay tiempo, narrá un salto y un game over.",
        timing: "2:00",
      },
    },
    {
      slug: "el-repo",
      title: "El repo en GitHub",
      kicker: "El repo · 0:45",
      component: ElRepoSlide,
      guide: {
        intro: "El proyecto quedó en github.com/wmoralesdev/flappy-cat, con README para buildear y jugar.",
        takeaway: "Cloná, abrí en Xcode y corrélo en el Simulador.",
      },
      speakerNotes: {
        script: "Dejá el URL visible para fotos. Si hay QR del meetup, podés mencionarlo.",
        timing: "0:45",
      },
    },
    {
      slug: "tips",
      title: "Tips para pedirle a Devin",
      kicker: "Tips · 1:30",
      component: TipsSlide,
      guide: {
        intro: "Para que cierre: stack concreto, restricciones del producto, y cómo se prueba y entrega.",
        sections: [
          { title: "Stack", body: "Lenguaje, frameworks y qué queda fuera." },
          { title: "Restricciones", body: "Mecánica, persistencia, look y detalles." },
          { title: "Entrega", body: "Comandos de build, capturas y repo." },
        ],
      },
      speakerNotes: {
        script: "Cerrá con: mientras más específico el pedido, menos idas y vueltas.",
        timing: "1:30",
      },
    },
    {
      slug: "testflight",
      title: "Siguiente paso: TestFlight",
      kicker: "Siguiente paso · 1:00",
      component: TestFlightSlide,
      guide: {
        intro: "Para un link público de TestFlight hace falta Apple Developer y Beta App Review. Evitá «Flappy» en el nombre de la store.",
        takeaway: "El tutorial de Devin documenta el upload a TestFlight como paso opcional.",
      },
      speakerNotes: {
        script: "No prometas que ya está en TestFlight: es el siguiente paso. Aclará lo del nombre por marcas.",
        timing: "1:00",
      },
    },
  ],
});
