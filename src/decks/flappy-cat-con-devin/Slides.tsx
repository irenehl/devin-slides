import type { CSSProperties } from "react";
import { speakers } from "../../brand/speakers";
import { DevinBot } from "../../brand/DevinBot";
import { EVENT } from "../../brand/event";
import { Accent, Bot, Cards, Chip, d, Eyebrow, SlideFrame } from "../kit/layouts";
import "./flappy-cat.css";

const ASSETS = "/talks/flappy-cat-con-devin";

export function LaIdeaSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="01">La idea · 0:45</Eyebrow>
      <h2 className="dv-heading">
        Un Flappy Cat nativo, con el tutorial de <Accent>iOS de Devin.</Accent>
      </h2>
      <p className="dv-lead">SwiftUI + SpriteKit en una VM macOS con Xcode y el Simulador ya listos.</p>
      <Cards
        items={[
          { title: "Flappy Cat", body: "Gato kawaii, arte en código.", color: "orange", bot: "gear" },
          { title: "SwiftUI + SpriteKit", body: "Sin deps de terceros.", color: "blue", bot: "blossom" },
          { title: "Entrega", body: "Simulador, capturas, repo.", color: "green", bot: "cross" },
        ]}
      />
    </SlideFrame>
  );
}

type Callout = { n: number; label: string; style: CSSProperties };

function AnnotatedSession({
  src,
  alt,
  callouts,
}: {
  src: string;
  alt: string;
  callouts: Callout[];
}) {
  return (
    <div className="fc-hero-shot dv-in-zoom" style={d(2)}>
      <img src={src} alt={alt} />
      {callouts.map((c) => (
        <div key={c.n} className={`fc-callout fc-callout--${c.n} dv-in-pop`} style={{ ...d(2 + c.n), ...c.style }}>
          <span className="fc-callout-n">{c.n}</span>
          <span className="fc-callout-label">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

export function AsiArrancaSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="02">Así arranca · 1:15</Eyebrow>
      <h2 className="dv-heading">
        macOS + el <Accent>prompt.</Accent>
      </h2>
      <p className="dv-lead">Devin ya está chequeando Xcode y el Simulador.</p>
      <AnnotatedSession
        src={`${ASSETS}/01-session-prompt.png`}
        alt="Sesión Devin: prompt pegado y chequeo de Xcode e iOS Simulator."
        callouts={[
          { n: 1, label: "Chat con Devin", style: {} },
          { n: 2, label: "Sesión macOS", style: {} },
          { n: 3, label: "Simulador y computadora", style: {} },
        ]}
      />
    </SlideFrame>
  );
}

export function ElPromptSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="03">El prompt · 1:15</Eyebrow>
      <h2 className="dv-heading">
        Stack, reglas y <Accent>cómo se prueba.</Accent>
      </h2>
      <div className="fc-meta dv-in" style={d(2)}>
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
      <div className="fc-prompt-row">
        <pre className="fc-prompt dv-in" style={d(3)}>
          {`Build "Flappy Cat": native iOS game in Swift.
• SwiftUI shell + SpriteKit via SpriteView
• No third-party deps; all art drawn in code
• Tap to jump, obstacles, score + best
• Difficulty ramp, kawaii, haptics, mute
• xcodebuild + simctl screenshots + GitHub`}
        </pre>
        <div className="fc-shot-frame dv-in-zoom" style={d(4)}>
          <img
            className="fc-shot"
            src={`${ASSETS}/01-session-prompt.png`}
            alt="El prompt pegado en el chat de Devin, sesión macOS."
            style={{ height: "100%", maxHeight: "34cqw", objectFit: "cover", objectPosition: "left top" }}
          />
        </div>
      </div>
    </SlideFrame>
  );
}

export function TrabajandoSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="04">Devin trabajando · 1:45</Eyebrow>
      <h2 className="dv-heading">
        Del entorno al juego en <Accent>~9m25s.</Accent>
      </h2>
      <div className="fc-stats-mini dv-in" style={d(2)}>
        <div className="fc-stat-pill">
          <strong>~9m25s</strong>
          <span>sesión</span>
        </div>
        <div className="fc-stat-pill">
          <strong>+1822</strong>
          <span>líneas</span>
        </div>
        <div className="fc-stat-pill">
          <strong>0 deps</strong>
          <span>terceros</span>
        </div>
      </div>
      <div className="fc-seq">
        <figure className="dv-in-zoom" style={d(3)}>
          <img src={`${ASSETS}/02-simulator-boot.png`} alt="Devin verifica el entorno y enciende el iOS Simulator." />
          <figcaption>01 · Entorno + Simulador</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(4)}>
          <img src={`${ASSETS}/04-tool-calls.png`} alt="Tool calls: ContentView, xcodebuild, simctl." />
          <figcaption>02 · Tool calls</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(5)}>
          <img src={`${ASSETS}/03-game-running.png`} alt="Flappy Cat corriendo: Tap to play." />
          <figcaption>03 · Juego corriendo</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

export function ElJuegoSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="05">El juego · 1:00</Eyebrow>
      <h2 className="dv-heading">
        Entre postes… y <Accent>Game Over.</Accent>
      </h2>
      <div className="fc-dual">
        <figure className="dv-in-zoom" style={d(2)}>
          <img src={`${ASSETS}/frame-midflight.png`} alt="Gato en pleno vuelo entre scratching posts; tests 6 passed." />
          <figcaption>Mid-flight · score en vivo</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(3)}>
          <img src={`${ASSETS}/frame-game-over.png`} alt="Game Over: Score 0, Best 5, Play again." />
          <figcaption>Game Over · Best 5</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

export function TestsSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="06">Las pruebas · 1:00</Eyebrow>
      <h2 className="dv-heading">
        6 passed · <Accent>0 failed.</Accent>
      </h2>
      <div className="fc-fill-shot dv-in-zoom" style={d(2)}>
        <img
          src={`${ASSETS}/frame-tests-passed.png`}
          alt="Panel de Flappy Cat Gameplay Test: 6 passed, 0 failed, en iPhone Simulator."
        />
      </div>
    </SlideFrame>
  );
}

export function DemoVideoSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="07">Demo · 1:45</Eyebrow>
      <h2 className="dv-heading">
        Dos clips: proceso y <Accent>gameplay.</Accent>
      </h2>
      <div className="fc-demo">
        <figure className="dv-in-zoom" style={d(2)}>
          <video src={`${ASSETS}/05-proceso.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Proceso en Devin · ~33 s</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(3)}>
          <video src={`${ASSETS}/06-gameplay.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Gameplay + tests · ~35 s</figcaption>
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
