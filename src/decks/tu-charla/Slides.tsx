import type { CSSProperties } from "react";
import { DevinSymbol } from "../../brand/Hex";
import { Accent, Bars, Bot, Checks, Chip, Columns, d, Eyebrow, SlideFrame, Terminal, Timeline, Window } from "../kit/layouts";
import "./tu-charla.css";

export function TresFormasSlide() {
  return (
    <SlideFrame className="tc-formas" tone="dark">
      <Eyebrow n="01">Elegí tu formato · 2:00</Eyebrow>
      <h2 className="dv-heading">
        Tres formas de subir <Accent color="gradient">tus slides.</Accent>
      </h2>
      <Columns
        items={[
          {
            bot: "gear",
            title: "El kit de Devin Slides",
            body: "Componentes listos que escalan a cualquier pantalla, se animan solos y cambian al tema oscuro.",
            meta: ["SlideFrame · Columns", "Terminal · Timeline", "Bots de Devin animados"],
          },
          {
            bot: "teardrop",
            title: "Imágenes exportadas",
            body: "Exportá tu presentación a imágenes y listalas con imageSlides().",
            meta: ["PNG · JPG · WebP · SVG", "public/talks/<slug>/"],
          },
          {
            bot: "dome",
            title: "Pedíselo a Devin",
            body: "La skill devin-slides le explica el kit. Vos revisás el pull request.",
            meta: ["skill devin-slides", "PR con vista previa"],
          },
        ]}
      />
    </SlideFrame>
  );
}

export function PullRequestSlide() {
  return (
    <SlideFrame className="tc-pr">
      <Eyebrow n="02">El recorrido · 2:00</Eyebrow>
      <h2 className="dv-heading">
        De un fork a la <Accent>pantalla grande.</Accent>
      </h2>
      <Timeline
        items={[
          { bot: "top-tab", label: "fork", title: "Una rama por charla" },
          { bot: "mushroom", label: "deck.ts", title: "Tu carpeta con defineTalk()" },
          { bot: "triangle", label: "talks.ts", title: "Tu turno en la agenda" },
          { bot: "cross", label: "pull request", title: "CI y vista previa" },
        ]}
      />
      <div className="tc-pr-ci">
        <span className="tc-pr-ci-label dv-in" style={d(8)}>
          Mientras tanto, CI
        </span>
        <Checks start={8} className="tc-pr-checks" items={[{ label: "typecheck" }, { label: "tests" }, { label: "build" }, { label: "vista previa" }]} />
      </div>
    </SlideFrame>
  );
}

export function PediseloSlide() {
  return (
    <SlideFrame className="tc-devin" tone="glow">
      <div className="tc-devin-text">
        <Eyebrow n="03">Pedíselo a Devin · 2:00</Eyebrow>
        <h2 className="dv-heading">
          Vos ponés la idea. <Accent>Devin arma el deck.</Accent>
        </h2>
        <p className="dv-lead">Contale el tema, el público y lo que querés que se lleven. Revisá el PR como el de cualquier persona del equipo.</p>
        <div className="tc-devin-chips dv-in" style={d(3)}>
          <Chip tone="soft" color="blue">
            tema
          </Chip>
          <Chip tone="soft" color="lavender">
            público
          </Chip>
          <Chip tone="soft" color="orange">
            15 min
          </Chip>
        </div>
      </div>
      <div className="tc-devin-session">
        <Bot bot="blossom" size={8.4} d={3} mood="boot" motion="sway" className="tc-devin-bot" rotate={-8} />
        <Terminal
          title="Devin · devin-slides"
          start={4}
          lines={[
            { role: "user", text: "Usá la skill devin-slides. Charla: «Code review con agentes», 15 min, público mixto." },
            { role: "devin", text: "Propongo 6 slides de contenido. Arranco por el outline y las guías del teléfono." },
            { role: "tool", text: "src/decks/code-review-con-agentes/deck.ts" },
            { role: "tool", text: "npm run typecheck && npm test && npm run build" },
            { role: "done", text: "PR listo: 9 slides, 2 encuestas, vista previa publicada." },
          ]}
        />
      </div>
    </SlideFrame>
  );
}

const GUIDE: [code: string, text: string, color: string][] = [
  ["guide.intro", "resume la slide", "blue"],
  ["guide.sections", "suma pasos o ejemplos", "lavender"],
  ["question", "abre una encuesta", "coral"],
  ["speakerNotes", "solo las ves vos", "green"],
];

export function DosLecturasSlide() {
  return (
    <SlideFrame className="tc-lecturas">
      <Eyebrow n="05">Dos lecturas · 1:30</Eyebrow>
      <h2 className="dv-heading">
        La pantalla <Accent color="blue">muestra.</Accent> El teléfono <Accent color="coral">explica.</Accent>
      </h2>
      <div className="tc-lecturas-grid">
        <Window title="pantalla · proyección" className="tc-screen dv-in-zoom" style={d(2)}>
          <span className="tc-label">En la pantalla</span>
          <p className="tc-screen-big">Una idea grande, un diagrama o una demo.</p>
          <Bot bot="squircle" size={7.4} d={5} mood="boot" motion="hop" className="tc-screen-bot" rotate={8} />
        </Window>
        <span className="tc-link dv-in" style={d(4)} aria-hidden="true" />
        <div className="tc-phone dv-in" style={d(3)}>
          <div className="tc-phone-bar">
            <span>
              <DevinSymbol />
              Devin Slides
            </span>
            <Chip tone="live" color="green">
              En vivo
            </Chip>
          </div>
          <span className="tc-label">En el teléfono</span>
          <ul className="tc-phone-guide">
            {GUIDE.map(([code, text, color], index) => (
              <li key={code} className="dv-in" style={d(5 + index, { "--accent": `var(--slide-${color})` } as CSSProperties)}>
                <code>{code}</code> {text}
              </li>
            ))}
          </ul>
          <div className="tc-phone-poll dv-in" style={d(9)}>
            <p>¿Cuánto debería durar una charla?</p>
            <Bars
              start={10}
              items={[
                { label: "10 min", value: 21, color: "lavender" },
                { label: "15 min", value: 58, color: "blue" },
                { label: "20 min", value: 21, color: "green" },
              ]}
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
