import { DevinSymbol } from "../../brand/Hex";
import { DevinBot } from "../../brand/DevinBot";
import { EVENT, eventPlace } from "../../brand/event";
import { HEX_PALETTE } from "../../brand/hexes";
import { talkDecks } from "../talks";
import { Accent, Bars, Bot, Checks, Chip, Columns, d, Eyebrow, LiveDot, OtterArt, Pill, SlideFrame, Steps, Terminal } from "../kit/layouts";
import "./event.css";

export function WelcomeSlide() {
  return (
    <SlideFrame className="ev-welcome" tone="glow">
      {/* The three bots of the Devin symbol. */}
      <Bot bot="octagon" size={12} x={63} y={12} d={2} mood="boot" motion="float" />
      <Bot bot="top-tab" size={12} x={76} y={19.5} d={3} mood="boot" motion="float" />
      <Bot bot="dome" size={12} x={63} y={27} d={4} mood="boot" motion="float" />
      <div className="ev-chips dv-in">
        <Chip tone="ink">{EVENT.name}</Chip>
        <Chip tone="live" color="green">
          Hoy · {EVENT.city}
        </Chip>
      </div>
      <h1 className="dv-display">
        Una noche para construir <Accent color="gradient">con Devin.</Accent>
      </h1>
      <p className="dv-lead">
        Cinco charlas cortas de la comunidad de {EVENT.city} sobre cómo trabajamos con un ingeniero de software con IA: qué le delegamos, cómo lo
        revisamos y qué aprendimos.
      </p>
    </SlideFrame>
  );
}

export function DevinSlide() {
  return (
    <SlideFrame className="ev-devin" tone="dark">
      <Eyebrow n="01">Contexto · qué es Devin</Eyebrow>
      <h2 className="dv-heading">
        Un compañero que toma una tarea y <Accent>vuelve con un pull request.</Accent>
      </h2>
      <Columns
        items={[
          { bot: "mushroom", title: "Su propia máquina", body: "Terminal, editor y navegador en la nube.", meta: ["shell · editor", "navegador"] },
          { bot: "dome", title: "Pull requests", body: "Planifica, programa, corre pruebas y responde al review.", meta: ["plan → código", "tests · review"] },
          { bot: "teardrop", title: "Donde ya trabajás", body: "Le pedís tareas desde las herramientas de tu equipo.", meta: ["chat · tickets", "tu repositorio"] },
          { bot: "gear", title: "Aprende tu forma", body: "Knowledge y playbooks guardan cómo trabaja tu equipo.", meta: ["knowledge", "playbooks"] },
        ]}
      />
    </SlideFrame>
  );
}

export function AgendaSlide() {
  const count = talkDecks.length;
  return (
    <SlideFrame className="ev-agenda">
      <Eyebrow n="02">La agenda de hoy</Eyebrow>
      <h2 className="dv-heading">
        {count === 1 ? "Una charla" : `${count} charlas`}, <Accent>quince minutos</Accent> cada una.
      </h2>
      <ol className="ev-agenda-list">
        {talkDecks.map((talk, index) => (
          <li key={talk.slug} className="dv-in-left" style={d(2 + index * 0.8, { "--row": talk.accent } as React.CSSProperties)}>
            <span className="ev-agenda-number">{String(index + 1).padStart(2, "0")}</span>
            {talk.speaker && (
              <span className="ev-agenda-bot" aria-hidden="true">
                <DevinBot bot={talk.speaker.bot} style={{ "--blink": `${index * 1.1}s` } as React.CSSProperties} />
              </span>
            )}
            <div>
              <strong>{talk.title}</strong>
              <span>
                {talk.speaker?.name} · {talk.category}
              </span>
            </div>
          </li>
        ))}
        <li className="dv-in-left ev-agenda-after" style={d(2 + count * 0.8)}>
          <span className="ev-agenda-number">{String(count + 1).padStart(2, "0")}</span>
          <span className="ev-agenda-bot" aria-hidden="true">
            <DevinBot bot="blossom" />
          </span>
          <div>
            <strong>Conversación y networking</strong>
            <span>Todos · {EVENT.hashtag}</span>
          </div>
        </li>
      </ol>
    </SlideFrame>
  );
}

export function JoinSlide() {
  return (
    <SlideFrame className="ev-join" tone="glow">
      <div className="ev-join-text">
        <Eyebrow n="03">Participá desde tu teléfono</Eyebrow>
        <h2 className="dv-heading">
          Cada charla tiene su guía <Accent color="coral">y sus preguntas.</Accent>
        </h2>
        <Steps
          columns={1}
          start={3}
          items={[
            { title: "Escaneá el QR", body: "Aparece en pantalla al empezar cada charla. Sin registro." },
            { title: "Seguí la guía", body: "Cambia con cada slide; leé a tu ritmo y volvé al vivo." },
            { title: "Respondé", body: "Te avisa cuando se abre una encuesta y ves los resultados." },
          ]}
        />
      </div>
      <div className="ev-phone dv-in-zoom" style={d(3)} aria-hidden="true">
        <div className="ev-phone-bar">
          <span className="ev-phone-brand">
            <DevinSymbol />
            Devin Slides
          </span>
          <Chip tone="live" color="green">
            En vivo
          </Chip>
        </div>
        <div className="ev-phone-who">
          <DevinBot bot="cross" />
          <span>
            <small>Tu bot</small>
            Cross curioso
          </span>
        </div>
        <p className="ev-phone-kicker">Bienvenida · 1:00</p>
        <p className="ev-phone-title">Una noche para construir con Devin</p>
        <p className="ev-phone-intro">Esta guía cambia sola con cada slide.</p>
        <div className="ev-phone-poll">
          <p>¿Ya trabajaste con Devin?</p>
          <Bars
            start={8}
            items={[
              { label: "Todos los días", value: 38, color: "green" },
              { label: "Lo estoy probando", value: 41, color: "blue" },
              { label: "Todavía no", value: 21, color: "lavender" },
            ]}
          />
        </div>
        <span className="ev-phone-note">Ejemplo</span>
      </div>
      <Bot bot="trapezoid" size={7} x={86} y={10} d={6} mood="boot" motion="hop" />
      <div className="ev-toast dv-in-pop" style={d(7)} aria-hidden="true">
        <LiveDot color="coral" />
        Se abrió una encuesta
      </div>
    </SlideFrame>
  );
}

export function SpeakSlide() {
  return (
    <SlideFrame className="ev-speak" tone="dark">
      <div className="ev-speak-text">
        <Eyebrow n="04">La próxima, hablás vos</Eyebrow>
        <h2 className="dv-heading">
          Tu charla entra con un <Accent color="gradient">pull request.</Accent>
        </h2>
        <p className="dv-lead">Todas las slides de hoy viven en un repositorio abierto. Hacé fork, elegí tu bot, agregá tu deck y abrí un PR: cada cambio trae su vista previa.</p>
        <Pill color={HEX_PALETTE.green} className="dv-in" style={d(3)}>
          src/decks/&lt;tu-charla&gt;/deck.ts
        </Pill>
      </div>
      <div className="ev-speak-side">
        <Bot bot="four-lobe" size={8} d={4} mood="boot" motion="sway" className="ev-speak-bot" rotate={8} />
        <Terminal
          title="Devin · nueva charla"
          start={3}
          lines={[
            { role: "user", text: "Armá mi charla «Cómo le delego tareas a Devin» con la skill devin-slides." },
            { role: "devin", text: "Creé el deck con 6 slides de contenido y sus guías para el teléfono." },
            { role: "done", text: "Abrí el pull request con la vista previa." },
          ]}
        />
        <Checks start={6} items={[{ label: "typecheck", detail: "12 s" }, { label: "tests", detail: "todo verde" }, { label: "vista previa", detail: "lista" }]} />
      </div>
    </SlideFrame>
  );
}

export function AfterSlide() {
  return (
    <SlideFrame className="ev-after" tone="dark">
      <Eyebrow n="Fin">Después de las charlas</Eyebrow>
      <p className="ev-hashtag dv-in" style={d(1)}>
        <Accent color="gradient">{EVENT.hashtag}</Accent>
      </p>
      <p className="dv-lead">La conversación sigue. Contá qué te llevás y etiquetá a quien conociste hoy.</p>
      <p className="ev-after-place dv-in" style={d(3)}>
        <DevinSymbol />
        {eventPlace}
      </p>
      <OtterArt x={71} y={14} w={22} d={2} />
    </SlideFrame>
  );
}
