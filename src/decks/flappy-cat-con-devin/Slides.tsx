import { Accent, Cards, Chip, Columns, d, Eyebrow, SlideFrame, Steps, Timeline, Window } from "../kit/layouts";
import "./flappy-cat.css";

const ASSETS = "/talks/flappy-cat-con-devin";

export function LaIdeaSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="01">La idea · 1:00</Eyebrow>
      <h2 className="dv-heading">
        Un juego nativo de iPhone… <Accent>pedido a Devin.</Accent>
      </h2>
      <p className="dv-lead">Quería ver si Devin podía armar un juego completo en Swift, correrlo en el Simulador y dejarlo en GitHub.</p>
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

export function ElTutorialSlide() {
  return (
    <SlideFrame tone="glow">
      <Eyebrow n="02">El tutorial · 1:00</Eyebrow>
      <h2 className="dv-heading">
        Basado en el tutorial oficial de <Accent>iOS con Devin.</Accent>
      </h2>
      <p className="dv-lead">docs.devin.ai → Tutorial Library → Build an iOS app with Devin. Devin trabaja en una VM macOS con Xcode y el Simulador listos.</p>
      <Steps
        items={[
          { title: "Elegí macOS", body: "En la sesión, plataforma macOS: Xcode, Simulador y Homebrew ya vienen." },
          { title: "Pedile el juego", body: "El tutorial arranca con un Flappy Otter; yo pedí Flappy Cat." },
          { title: "Miralo construir", body: "Crea el proyecto, compila, abre el Simulador y prueba el juego." },
          { title: "Iterá o publicá", body: "Seguís en la misma sesión; TestFlight es el paso opcional." },
        ]}
      />
    </SlideFrame>
  );
}

export function ElPromptSlide() {
  return (
    <SlideFrame className="fc-split">
      <div className="fc-split-text">
        <Eyebrow n="03">El prompt · 1:30</Eyebrow>
        <h2 className="dv-heading">
          Un pedido concreto: stack, reglas y <Accent>entregables.</Accent>
        </h2>
        <p className="dv-lead">No fue «haceme un jueguito». Fue un brief con restricciones y cómo demostrar que funciona.</p>
        <div className="fc-meta dv-in" style={d(3)}>
          <Chip tone="soft" color="blue">
            SwiftUI + SpriteKit
          </Chip>
          <Chip tone="soft" color="orange">
            sin deps
          </Chip>
          <Chip tone="soft" color="green">
            xcodebuild
          </Chip>
          <Chip tone="soft" color="lavender">
            simctl + GitHub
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

export function PreparandoSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="04">Preparando el entorno · 1:00</Eyebrow>
      <h2 className="dv-heading">
        Primero chequea Xcode y <Accent>enciende el Simulador.</Accent>
      </h2>
      <div className="fc-grid-2">
        <Window title="sesión · prompt + entorno" className="dv-in-zoom" style={d(2)}>
          <img
            className="fc-shot"
            src={`${ASSETS}/01-session-prompt.png`}
            alt="Sesión de Devin «Build SwiftUI SpriteKit Flappy Cat Game»: el prompt y Devin revisando Xcode y el Simulador."
          />
        </Window>
        <Window title="razonamiento · repo + boot" className="dv-in-zoom" style={d(3)}>
          <img
            className="fc-shot"
            src={`${ASSETS}/02-simulator-boot.png`}
            alt="Devin verifica macOS/Xcode, crea el repo wmoralesdev/flappy-cat y arranca el iOS Simulator."
          />
        </Window>
      </div>
    </SlideFrame>
  );
}

export function TrabajandoSlide() {
  return (
    <SlideFrame className="fc-split">
      <div className="fc-split-text">
        <Eyebrow n="05">Devin trabajando · 1:30</Eyebrow>
        <h2 className="dv-heading">
          Edita, compila, captura… <Accent>~10 minutos.</Accent>
        </h2>
        <p className="dv-lead">Tool calls reales: ContentView.swift, xcodebuild y xcrun simctl screenshot. Al rato: +1822 líneas.</p>
        <div className="fc-stats">
          <div className="fc-stat dv-in" style={d(3)}>
            <strong>~10 min</strong>
            <span>de sesión activa</span>
          </div>
          <div className="fc-stat dv-in" style={d(4)}>
            <strong>+1822</strong>
            <span>líneas en el diff</span>
          </div>
          <div className="fc-stat dv-in" style={d(5)}>
            <strong>0 deps</strong>
            <span>terceros</span>
          </div>
        </div>
      </div>
      <Window title="tool calls · start screen" className="fc-split-media fc-shot-frame dv-in-zoom" style={d(3)}>
        <img
          className="fc-shot"
          src={`${ASSETS}/04-tool-calls.png`}
          alt="Devin edita ContentView.swift, corre xcodebuild y toma capturas con simctl junto a la pantalla de inicio."
        />
      </Window>
    </SlideFrame>
  );
}

export function ResultadoSlide() {
  return (
    <SlideFrame className="fc-split">
      <div className="fc-split-text">
        <Eyebrow n="06">El resultado · 1:00</Eyebrow>
        <h2 className="dv-heading">
          En el Simulador: título, gato naranja y <Accent>«Tap to play».</Accent>
        </h2>
        <p className="dv-lead">A los ~9m25s el juego ya corría en el iPhone simulado. Devin no inventó assets: todo el arte salió del código.</p>
        <Timeline
          items={[
            { bot: "gear", label: "shell", title: "SwiftUI envuelve SpriteView" },
            { bot: "blossom", label: "game", title: "Tap, obstáculos y score" },
            { bot: "cross", label: "polish", title: "Haptics, sonido y mute" },
          ]}
        />
      </div>
      <Window title="iOS Simulator · Flappy Cat" className="fc-split-media fc-shot-frame dv-in-zoom" style={d(3)}>
        <img
          className="fc-shot"
          src={`${ASSETS}/03-game-running.png`}
          alt="Flappy Cat en el Simulador: pantalla de inicio con el gato naranja y Tap to play."
        />
      </Window>
    </SlideFrame>
  );
}

export function DemoVideoSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="07">Demo · 2:00</Eyebrow>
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

export function ElRepoSlide() {
  return (
    <SlideFrame tone="glow">
      <Eyebrow n="08">El repo · 0:45</Eyebrow>
      <div className="fc-repo">
        <div>
          <h2 className="dv-heading">
            Todo quedó en GitHub, con <Accent>README.</Accent>
          </h2>
          <p className="dv-lead">Devin empujó el proyecto a un repo nuevo. Podés clonar, abrir en Xcode y correrlo en el Simulador.</p>
          <p className="fc-repo-url dv-in" style={d(3)}>
            github.com/wmoralesdev/flappy-cat
          </p>
        </div>
        <ul className="fc-repo-list">
          <li className="dv-in" style={d(3)}>
            <code>SwiftUI</code>
            <span>App shell y SpriteView</span>
          </li>
          <li className="dv-in" style={d(4)}>
            <code>SpriteKit</code>
            <span>Física, obstáculos y score</span>
          </li>
          <li className="dv-in" style={d(5)}>
            <code>UserDefaults</code>
            <span>Mejor puntaje local</span>
          </li>
          <li className="dv-in" style={d(6)}>
            <code>README</code>
            <span>Cómo buildear y jugar</span>
          </li>
        </ul>
      </div>
    </SlideFrame>
  );
}

export function TipsSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="09">Tips · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Cómo pedirle a Devin un proyecto <Accent>que cierre.</Accent>
      </h2>
      <Columns
        items={[
          {
            bot: "gear",
            title: "Stack concreto",
            body: "Decí el lenguaje, los frameworks y qué no querés (sin deps de terceros).",
            meta: ["SwiftUI + SpriteKit", "arte en código"],
          },
          {
            bot: "blossom",
            title: "Restricciones del juego",
            body: "Mecánica, persistencia, dificultad, look y detalles (haptics, mute).",
            meta: ["tap · score · ramp", "kawaii"],
          },
          {
            bot: "cross",
            title: "Cómo se prueba y entrega",
            body: "Simulador con xcodebuild, capturas con simctl y push a GitHub con README.",
            meta: ["evidencia", "repo listo"],
          },
        ]}
      />
    </SlideFrame>
  );
}

export function TestFlightSlide() {
  return (
    <SlideFrame>
      <Eyebrow n="10">Siguiente paso · 1:00</Eyebrow>
      <h2 className="dv-heading">
        Del Simulador a un link de <Accent>TestFlight.</Accent>
      </h2>
      <p className="dv-lead">Para probarlo en un iPhone real hace falta cuenta de Apple Developer y pasar Beta App Review. Evitá «Flappy» en el nombre de la tienda.</p>
      <Cards
        columns={3}
        items={[
          { title: "Apple Developer", body: "Cuenta activa para firmar y subir el build.", color: "blue" },
          { title: "Beta App Review", body: "TestFlight público pasa por revisión de Apple.", color: "lavender" },
          { title: "Nombre limpio", body: "No uses «Flappy» en el nombre que va a la store.", color: "coral" },
        ]}
      />
    </SlideFrame>
  );
}
