import { speakers } from "../../brand/speakers";
import { DevinBot } from "../../brand/DevinBot";
import { EVENT } from "../../brand/event";
import { Accent, Bot, Cards, Chip, d, Eyebrow, SlideFrame, Window } from "../kit/layouts";
import "./flappy-cat.css";

const ASSETS = "/talks/flappy-cat-con-devin";

export function LaIdeaSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="01">La idea · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Un juego nativo de iPhone, siguiendo el tutorial de <Accent>iOS de Devin.</Accent>
      </h2>
      <p className="dv-lead">
        Quería ver si Devin armaba un Flappy Cat completo en Swift, lo corría en el Simulador y lo dejaba en GitHub. Devin corre en una VM macOS que ya trae Xcode y el Simulador.
      </p>
      <Cards
        items={[
          { title: "Flappy Cat", body: "Un Flappy Bird con un gato kawaii, dibujado en código.", color: "orange", bot: "gear" },
          { title: "SwiftUI + SpriteKit", body: "Shell nativo y el juego en SpriteView, sin dependencias.", color: "blue", bot: "blossom" },
          { title: "Entrega cerrada", body: "Simulador, capturas y un repo con README.", color: "green", bot: "cross" },
        ]}
      />
    </SlideFrame>
  );
}

export function ElPromptSlide() {
  return (
    <SlideFrame className="fc-split">
      <div className="fc-split-text">
        <Eyebrow n="02">El prompt · 2:00</Eyebrow>
        <h2 className="dv-heading">
          Un pedido concreto: stack, reglas y <Accent>entregables.</Accent>
        </h2>
        <p className="dv-lead">No fue «haceme un jueguito». Fue un brief con restricciones y cómo demostrar que funciona.</p>
        <div className="fc-meta dv-in" style={d(3)}>
          <Chip tone="soft" color="blue">
            stack concreto
          </Chip>
          <Chip tone="soft" color="orange">
            reglas del juego
          </Chip>
          <Chip tone="soft" color="green">
            cómo se prueba y entrega
          </Chip>
        </div>
      </div>
      <pre className="fc-prompt dv-in" style={d(2)}>
        {`Build "Flappy Cat": native iOS game in Swift.
• SwiftUI shell + SpriteKit via SpriteView
• No third-party deps; all art drawn in code
• Tap to jump, scrolling obstacles, score +
  best score in UserDefaults, game over + replay
• Difficulty ramp, kawaii look, haptics, muteable sound
• Run in iOS Simulator (xcodebuild), take screenshots
  (xcrun simctl), push a new GitHub repo + README`}
      </pre>
    </SlideFrame>
  );
}

export function TrabajandoSlide() {
  return (
    <SlideFrame className="fc-trabajando">
      <Eyebrow n="03">Devin trabajando · 2:30</Eyebrow>
      <h2 className="dv-heading">
        Edita, compila, captura… <Accent>~9m25s.</Accent>
      </h2>
      <p className="dv-lead">Chequea Xcode, prende el Simulador, arma el juego y deja evidencia: tool calls + start screen.</p>
      <div className="fc-stats">
        <div className="fc-stat dv-in" style={d(2)}>
          <strong>~9m25s</strong>
          <span>hasta el juego corriendo</span>
        </div>
        <div className="fc-stat dv-in" style={d(3)}>
          <strong>+1822</strong>
          <span>líneas en el diff</span>
        </div>
        <div className="fc-stat dv-in" style={d(4)}>
          <strong>0 deps</strong>
          <span>terceros</span>
        </div>
      </div>
      <div className="fc-grid-2">
        <Window title="iOS Simulator · Flappy Cat" className="fc-shot-frame dv-in-zoom" style={d(3)}>
          <img
            className="fc-shot"
            src={`${ASSETS}/03-game-running.png`}
            alt="Flappy Cat en el Simulador: pantalla de inicio con el gato naranja y Tap to play."
          />
        </Window>
        <Window title="tool calls · start screen" className="fc-shot-frame dv-in-zoom" style={d(4)}>
          <img
            className="fc-shot"
            src={`${ASSETS}/04-tool-calls.png`}
            alt="Devin edita ContentView.swift, corre xcodebuild y toma capturas con simctl junto a la pantalla de inicio."
          />
        </Window>
      </div>
    </SlideFrame>
  );
}

export function DemoVideoSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="04">Demo · 2:30</Eyebrow>
      <h2 className="dv-heading">
        Dos clips: el proceso y el <Accent>gameplay.</Accent>
      </h2>
      <div className="fc-demo">
        <figure className="dv-in-zoom" style={d(2)}>
          <video src={`${ASSETS}/05-proceso.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Proceso en Devin · ~33 s</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(3)}>
          <video src={`${ASSETS}/06-gameplay.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Gameplay en el Simulador · ~35 s</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

/** Cierre del kit: repo + TestFlight + preguntas. */
export function CierreSlide() {
  const speaker = speakers.saul;
  return (
    <SlideFrame className="dv-closing fc-cierre" tone="dark" footer={false}>
      <Eyebrow n="Fin">Cierre · 0:30</Eyebrow>
      <h1 className="dv-display">
        ¿Preguntas<Accent>?</Accent>
      </h1>
      <p className="fc-repo-url dv-in" style={d(2)}>
        github.com/wmoralesdev/flappy-cat
      </p>
      <p className="dv-lead dv-in" style={d(3)}>
        Siguiente paso: TestFlight (cuenta de Apple Developer + Beta App Review).
      </p>
      <div className="dv-closing-speaker dv-in" style={d(4)}>
        <span className="dv-talk-cover-bot">
          <DevinBot bot={speaker.bot} />
        </span>
        <div>
          <strong>{speaker.name}</strong>
          <span>{speaker.role ?? EVENT.name}</span>
        </div>
      </div>
      <Bot bot={speaker.bot} size={17} x={66} y={9} d={2} mood="boot" motion="sway" />
      <span className="dv-bubble dv-in-pop" style={d(5)} aria-hidden="true">
        ?
      </span>
    </SlideFrame>
  );
}
