import type { CSSProperties, ReactNode } from "react";
import { DevinSymbol } from "../../brand/Hex";
import { DevinBot, type BotMood } from "../../brand/DevinBot";
import { Otter } from "../../brand/Otter";
import { BOTS, BOT_IDS, type BotId } from "../../brand/bots";
import { DevinLogo } from "../../brand/Brand";
import { EVENT, eventPlace } from "../../brand/event";
import { firstName, speakerColor, type Speaker } from "../../brand/speakers";
import { HEX_PALETTE } from "../../brand/hexes";
import { useSlideInfo } from "./SlideInfo";
import "./kit.css";

/* ------------------------------------------------------------------ */
/* Motion and color helpers                                            */
/* ------------------------------------------------------------------ */

/**
 * Entrance order. Add className="dv-in" (or dv-in-zoom, dv-in-pop,
 * dv-in-left, dv-in-up) and style={d(n)}: higher n enters later. Kit
 * components stagger themselves; the eyebrow is 0, the heading 1, the lead 2.
 */
export const d = (n: number, style?: CSSProperties) => ({ "--d": n, ...style }) as CSSProperties;

/** Accent colors from devin.ai. Use them for shapes, numbers and a few words. */
export type Accent = "blue" | "sky" | "green" | "coral" | "lavender" | "orange";
export const ACCENTS: Record<Accent, string> = {
  blue: HEX_PALETTE.blue,
  sky: HEX_PALETTE.sky,
  green: HEX_PALETTE.green,
  coral: HEX_PALETTE.coral,
  lavender: HEX_PALETTE.lavender,
  orange: HEX_PALETTE.orange,
};

/** Bots that keep a speaker's bot company on covers, in this order (the speaker's own bot is skipped). */
const CREW: BotId[] = ["top-tab", "dome", "teardrop", "octagon", "triangle", "squircle", "gear", "mushroom", "cross", "trapezoid"];
export const crewFor = (bot: BotId, count: number) => CREW.filter((id) => id !== bot).slice(0, count);

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

/**
 * The canvas mood. light: near-white with guide rules · dark: night with a
 * dot grid and glows (dark in both themes) · glow: soft drifting color.
 */
export type SlideTone = "light" | "dark" | "glow";

function Backdrop({ tone }: { tone: SlideTone }) {
  return (
    <div className={`dv-backdrop dv-backdrop--${tone}`} aria-hidden="true">
      {tone !== "light" && (
        <>
          <span className="dv-blob dv-blob--a" />
          <span className="dv-blob dv-blob--b" />
          <span className="dv-blob dv-blob--c" />
        </>
      )}
    </div>
  );
}

/** Every Devin slide: 16:9 canvas, a top bar, a footer, the progress line and a backdrop. */
export function SlideFrame({
  children,
  className = "",
  label,
  footer = true,
  chrome = true,
  tone = "light",
  style,
}: {
  children: ReactNode;
  className?: string;
  /** Accessible name of the slide; defaults to nothing (the heading names it). */
  label?: string;
  /** Bottom line: speaker and slide number. */
  footer?: boolean;
  /** Top line: Devin symbol, event and talk title. */
  chrome?: boolean;
  tone?: SlideTone;
  style?: CSSProperties;
}) {
  const info = useSlideInfo();
  const number = info ? Number(info.number) : 0;
  const total = info ? Number(info.total) : 0;
  const accent = info?.accent ?? (info?.speaker ? speakerColor(info.speaker) : HEX_PALETTE.blue);
  return (
    <section
      className={`slide-canvas dv-slide dv-tone-${tone} ${chrome ? "dv-has-chrome" : ""} ${className}`}
      data-slide-theme={tone === "dark" ? "dark" : undefined}
      aria-label={label}
      style={{ "--talk": accent, ...style } as CSSProperties}
    >
      <Backdrop tone={tone} />
      {chrome && (
        <header className="dv-chrome" aria-hidden="true">
          <span className="dv-chrome-event">
            <DevinSymbol />
            {EVENT.name} · {EVENT.city}
          </span>
          <span className="dv-chrome-title">{info?.deckTitle ?? EVENT.hashtag}</span>
        </header>
      )}
      {children}
      {footer && (
        <footer className="dv-footer">
          <span className="dv-footer-who">
            {info?.speaker && <DevinBot bot={info.speaker.bot} className="dv-footer-bot" />}
            <strong>{info?.speaker ? info.speaker.name : EVENT.name}</strong>
            <span>{info?.speaker?.role ?? EVENT.hashtag}</span>
          </span>
          {info && (
            <span className="dv-footer-number">
              {info.number}
              <span> / {info.total}</span>
            </span>
          )}
        </footer>
      )}
      {total > 0 && (
        <span
          className="dv-progress"
          aria-hidden="true"
          style={{ "--p": Math.min(1, number / total), "--p0": Math.max(0, (number - 1) / total) } as CSSProperties}
        />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Type and labels                                                     */
/* ------------------------------------------------------------------ */

/** Small monospace label above a heading. `n` adds a numbered badge: <Eyebrow n="02">El cambio</Eyebrow>. */
export function Eyebrow({ children, n, className = "", style }: { children: ReactNode; n?: string; className?: string; style?: CSSProperties }) {
  return (
    <p className={`dv-eyebrow ${className}`} style={style}>
      {n && <span className="dv-eyebrow-n">{n}</span>}
      {children}
    </p>
  );
}

/**
 * A few highlighted words. "talk" (default) is the deck's color, from the
 * speaker's bot; "gradient" is devin.ai's green → orange → purple.
 */
export function Accent({ children, color = "talk" }: { children: ReactNode; color?: "talk" | Accent | "gradient" }) {
  return <span className={`dv-accent dv-accent--${color}`}>{children}</span>;
}

/** Tag with a colored hex bullet, e.g. the topic of a talk. */
export function Pill({ children, color, className = "", style }: { children: ReactNode; color?: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={`dv-pill ${className}`} style={{ ...(color ? { "--pill": color } : {}), ...style } as CSSProperties}>
      {children}
    </span>
  );
}

/** Rounded label. ink: solid · outline: hairline · live: with a pulsing dot · soft: tinted. */
export function Chip({
  children,
  tone = "outline",
  color = "green",
  className = "",
  style,
}: {
  children: ReactNode;
  tone?: "ink" | "outline" | "live" | "soft";
  color?: Accent;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`dv-chip dv-chip--${tone} ${className}`} style={{ "--chip": ACCENTS[color], ...style } as CSSProperties}>
      {tone === "live" && <LiveDot color={color} />}
      {children}
    </span>
  );
}

/** A pulsing status dot: green for "working", coral for "recording". */
export function LiveDot({ color = "green" }: { color?: Accent }) {
  return <span className="dv-live-dot" style={{ "--dot": ACCENTS[color] } as CSSProperties} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Bots                                                                */
/* ------------------------------------------------------------------ */

/** How a bot moves while ambient motion runs. */
export type BotMotion = "float" | "sway" | "hop" | "none";

/**
 * One of Devin's bots on a slide, sized in cqw. With x/y (cqw from the
 * slide's top-left corner) it is placed absolutely. It pops in at entrance
 * `d`; mood "boot" lights its eyes up right after; `zzz` shows it asleep.
 */
export function Bot({
  bot,
  size,
  x,
  y,
  d: delay = 2,
  rotate = 0,
  mood = "awake",
  motion = "float",
  zzz = false,
  className = "",
  style,
}: {
  bot: BotId;
  size: number;
  x?: number;
  y?: number;
  d?: number;
  rotate?: number;
  mood?: BotMood;
  motion?: BotMotion;
  zzz?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const placed = x !== undefined && y !== undefined;
  const slot = {
    "--size": `${size}cqw`,
    "--d": delay,
    "--r": `${rotate}deg`,
    "--phase": `${-((delay * 0.83) % 4.4).toFixed(2)}s`,
    "--blink": `${((delay * 1.37) % 5.6).toFixed(2)}s`,
    ...(placed ? { left: `${x}cqw`, top: `${y}cqw` } : {}),
    ...style,
  } as CSSProperties;
  return (
    <span className={`dv-bot-slot dv-in-pop ${placed ? "dv-bot-slot--placed" : ""} ${className}`} style={slot} aria-hidden="true">
      <span className={`dv-motion dv-motion--${motion}`}>
        <DevinBot bot={bot} mood={mood} />
      </span>
      {zzz && (
        <span className="dv-zzz">
          <span>z</span>
          <span>z</span>
          <span>z</span>
        </span>
      )}
    </span>
  );
}

/** Bots on a turning ring around (x, y): they orbit and stay upright. */
export function BotOrbit({
  x,
  y,
  size,
  bots,
  reverse = false,
  botSize = 5.4,
  start = 3,
  seconds = 48,
}: {
  x: number;
  y: number;
  size: number;
  bots: BotId[];
  reverse?: boolean;
  botSize?: number;
  start?: number;
  seconds?: number;
}) {
  return (
    <span
      className={`dv-orbit ${reverse ? "dv-orbit--reverse" : ""}`}
      style={{ left: `${x - size / 2}cqw`, top: `${y - size / 2}cqw`, "--size": `${size}cqw`, "--spin": `${seconds}s` } as CSSProperties}
      aria-hidden="true"
    >
      {bots.map((bot, index) => (
        <span
          key={bot}
          className="dv-orbit-seat"
          style={{ "--angle": `${(360 / bots.length) * index + 20}deg`, "--radius": `${size / 2}cqw`, "--seat": `${botSize}cqw` } as CSSProperties}
        >
          <span className="dv-orbit-upright">
            <Bot bot={bot} size={botSize} d={start + index} motion="none" />
          </span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Content blocks                                                      */
/* ------------------------------------------------------------------ */

export type CardItem = {
  title: string;
  body?: string;
  /** A small bot in the corner. */
  bot?: BotId;
  /** Fills the card with a color; text switches to white. */
  color?: string;
  tag?: string;
};

/** 2–4 cards in a row (or a grid with `columns`): comparisons, features, options. They enter one by one. */
export function Cards({ items, columns = items.length, start = 2 }: { items: CardItem[]; columns?: number; start?: number }) {
  return (
    <div className="dv-cards" style={{ "--columns": columns } as CSSProperties}>
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`dv-card dv-in ${item.color ? "dv-card--filled" : ""}`}
          style={d(start + index, item.color ? ({ "--card": item.color } as CSSProperties) : undefined)}
        >
          {item.tag && <span className="dv-card-tag">{item.tag}</span>}
          <h3>{item.title}</h3>
          {item.body && <p>{item.body}</p>}
          {item.bot && <Bot bot={item.bot} size={6} d={start + index + 1} className="dv-card-bot" rotate={index % 2 ? 8 : -8} />}
        </article>
      ))}
    </div>
  );
}

export type ColumnItem = {
  title: string;
  body?: string;
  bot: BotId;
  /** Short mono lines at the bottom: features, tools, tags. */
  meta?: string[];
};

/** 3–4 columns, each led by a floating bot: roles, capabilities, options. */
export function Columns({ items, start = 2 }: { items: ColumnItem[]; start?: number }) {
  return (
    <ol className="dv-columns" style={{ "--columns": items.length } as CSSProperties}>
      {items.map((item, index) => (
        <li key={item.title} className="dv-column dv-in" style={d(start + index, { "--accent": BOTS[item.bot].color } as CSSProperties)}>
          <Bot bot={item.bot} size={9} d={start + index} mood="boot" rotate={index % 2 ? 6 : -6} />
          <span className="dv-column-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          {item.body && <p>{item.body}</p>}
          {item.meta && (
            <ul className="dv-column-meta">
              {item.meta.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

/** A numbered sequence: a flow, a demo, a recipe. */
export function Steps({ items, columns = items.length, start = 2 }: { items: { title: string; body?: string }[]; columns?: number; start?: number }) {
  return (
    <ol className="dv-steps" style={{ "--columns": columns } as CSSProperties}>
      {items.map((item, index) => (
        <li key={item.title} className="dv-in" style={d(start + index)}>
          <span className="dv-step-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          {item.body && <p>{item.body}</p>}
        </li>
      ))}
    </ol>
  );
}

export type TimelineItem = { title: string; label?: string; bot: BotId };

/** Bots joined by a flowing dashed line: a process from left to right. Each bot wakes up in turn. */
export function Timeline({ items, start = 2 }: { items: TimelineItem[]; start?: number }) {
  return (
    <ol className="dv-timeline" style={{ "--columns": items.length } as CSSProperties}>
      {items.map((item, index) => (
        <li key={item.title} className={index === items.length - 1 ? "dv-timeline-last" : undefined}>
          <Bot bot={item.bot} size={8} d={start + index * 1.6} mood="boot" motion={index === items.length - 1 ? "hop" : "float"} />
          <span className="dv-in" style={d(start + index * 1.6 + 0.6)}>
            {item.label && (
              <span className="dv-timeline-label">
                {String(index + 1).padStart(2, "0")} · {item.label}
              </span>
            )}
            <strong>{item.title}</strong>
          </span>
        </li>
      ))}
    </ol>
  );
}

export type TerminalLine = {
  /** user: what you asked · devin: what the agent says · tool: a command it ran · done: a finished step · note: a comment. */
  role: "user" | "devin" | "tool" | "done" | "note";
  text: string;
};

/**
 * A Devin session, as a window: perfect for demos, prompts and agent runs.
 * Lines type in one after the other, starting at entrance `start`.
 */
export function Terminal({
  title = "Devin · sesión",
  lines,
  className = "",
  start = 3,
  status = "trabajando",
}: {
  title?: string;
  lines: TerminalLine[];
  className?: string;
  start?: number;
  /** Small live chip in the title bar; false hides it. */
  status?: string | false;
}) {
  return (
    <figure className={`dv-terminal dv-in-zoom ${className}`} style={d(start - 1)} data-slide-theme="dark">
      <figcaption className="dv-terminal-bar">
        <span className="dv-terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="dv-terminal-title">{title}</span>
        {status && (
          <span className="dv-terminal-status">
            <LiveDot color="green" />
            {status}
          </span>
        )}
      </figcaption>
      <ol className="dv-terminal-body">
        {lines.map((line, index) => (
          <li key={index} className={`dv-terminal-line dv-terminal-line--${line.role} dv-type`} style={{ "--t": start + index * 7 } as CSSProperties}>
            <span className="dv-terminal-prefix" aria-hidden="true">
              {line.role === "user" && "›"}
              {line.role === "devin" && <DevinSymbol />}
              {line.role === "tool" && "$"}
              {line.role === "done" && "✓"}
              {line.role === "note" && "//"}
            </span>
            <span>
              {line.text}
              {index === lines.length - 1 && <span className="dv-cursor" aria-hidden="true" />}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** A plain app window for mock-ups: put any content inside. */
export function Window({ title, children, className = "", style }: { title: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <figure className={`dv-window ${className}`} style={style}>
      <figcaption className="dv-window-bar">
        <span className="dv-terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{title}</span>
      </figcaption>
      <div className="dv-window-body">{children}</div>
    </figure>
  );
}

/** Checks that run and turn green one after the other: CI, a checklist, a review. */
export function Checks({ items, start = 3, className = "" }: { items: { label: string; detail?: string }[]; start?: number; className?: string }) {
  return (
    <ul className={`dv-checks ${className}`}>
      {items.map((item, index) => (
        <li key={item.label} className="dv-in" style={d(start + index * 0.6, { "--done": `${start * 95 + 700 + index * 520}ms` } as CSSProperties)}>
          <span className="dv-check-icon" aria-hidden="true">
            <span className="dv-check-spin" />
            <span className="dv-check-ok">✓</span>
          </span>
          <span className="dv-check-label">{item.label}</span>
          {item.detail && <span className="dv-check-detail">{item.detail}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Horizontal bars that fill on entrance: poll results, shares, comparisons. */
export function Bars({ items, start = 3, className = "" }: { items: { label: string; value: number; color?: Accent }[]; start?: number; className?: string }) {
  const order: Accent[] = ["blue", "green", "lavender", "coral", "orange", "sky"];
  return (
    <ul className={`dv-bars ${className}`}>
      {items.map((item, index) => (
        <li
          key={item.label}
          className="dv-in"
          style={d(start + index, { "--value": `${item.value}%`, "--bar": ACCENTS[item.color ?? order[index % order.length]] } as CSSProperties)}
        >
          <span className="dv-bar-fill" />
          <span className="dv-bar-label">{item.label}</span>
          <strong>{item.value}%</strong>
        </li>
      ))}
    </ul>
  );
}

/** A full-bleed image: a slide exported from your presentation tool or a PDF. */
export function ImageSlide({ src, alt, fit = "contain" }: { src: string; alt: string; fit?: "contain" | "cover" }) {
  const info = useSlideInfo();
  return (
    <section className="slide-canvas dv-slide dv-image-slide" aria-label={alt}>
      <img src={src} alt={alt} draggable={false} style={{ objectFit: fit }} />
      {info && (
        <span className="dv-image-number" aria-hidden="true">
          {info.number}
        </span>
      )}
    </section>
  );
}

/** Devin's otter (official illustration) placed on the slide; width in cqw. */
export function OtterArt({ x, y, w, d: delay = 2, className = "" }: { x: number; y: number; w: number; d?: number; className?: string }) {
  return (
    <span className={`dv-otter-slot dv-in-up ${className}`} style={d(delay, { left: `${x}cqw`, top: `${y}cqw`, width: `${w}cqw` } as CSSProperties)} aria-hidden="true">
      <Otter />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Complete slides shared by every deck.                               */
/* ------------------------------------------------------------------ */

/** Slide 00: the holding screen. Devin's otter waits with the audience. */
export function HoldingCoverSlide() {
  return (
    <SlideFrame className="dv-cover" tone="light" footer={false} chrome={false} label={`${EVENT.name} ${EVENT.edition}, ${EVENT.city}`}>
      <span className="dv-cover-disc dv-in-zoom" style={d(1)} aria-hidden="true" />
      <OtterArt x={64} y={8} w={27} d={3} />
      <DevinLogo className="dv-cover-logo dv-in" />
      <div className="dv-cover-title">
        <p className="dv-eyebrow" style={d(1)}>
          // La charla empieza en unos minutos<span className="dv-cursor" aria-hidden="true" />
        </p>
        <h1 className="dv-in" style={d(2)}>
          {EVENT.name}
          <br />
          <span className="dv-cover-edition">{EVENT.edition}</span>
        </h1>
      </div>
      <div className="dv-cover-meta dv-in" style={d(4)}>
        <span>{eventPlace}</span>
        <Chip tone="live" color="green">
          {EVENT.hashtag}
        </Chip>
      </div>
    </SlideFrame>
  );
}

/** How a talk's cover (slide 01) looks. Each speaker picks one so the five talks don't look alike. */
export type CoverStyle = "portal" | "stack" | "peek" | "orbit" | "wall";

function highlightTitle(title: string, highlight?: string) {
  if (!highlight || !title.includes(highlight)) return title;
  const at = title.indexOf(highlight);
  return (
    <>
      {title.slice(0, at)}
      <Accent>{highlight}</Accent>
      {title.slice(at + highlight.length)}
    </>
  );
}

function CoverArt({ style, bot }: { style: CoverStyle; bot: BotId }) {
  switch (style) {
    case "stack": {
      const [a, b, c] = crewFor(bot, 3);
      return (
        <div className="dv-art dv-art--stack" aria-hidden="true">
          <span className="dv-art-disc dv-in-zoom" style={d(1)} />
          <div className="dv-stack">
            <Bot bot={bot} size={15} d={6} motion="hop" />
            <Bot bot={a} size={12} d={4} rotate={-9} motion="sway" />
            <Bot bot={b} size={13} d={3} rotate={7} motion="sway" />
            <Bot bot={c} size={14} d={2} rotate={-4} motion="none" />
          </div>
        </div>
      );
    }
    case "peek":
      return (
        <div className="dv-art dv-art--peek" aria-hidden="true">
          <span className="dv-peek-block dv-in-left" style={d(0)} />
          <Bot bot={bot} size={34} x={63} y={20} d={3} mood="boot" className="dv-peek-bot" />
          {crewFor(bot, 2).map((id, index) => (
            <Bot key={id} bot={id} size={6} x={index ? 89 : 64.5} y={index ? 9 : 10} d={6 + index} rotate={index ? 10 : -10} />
          ))}
        </div>
      );
    case "orbit":
      return (
        <div className="dv-art dv-art--orbit" aria-hidden="true">
          <BotOrbit x={77} y={29} size={36} bots={crewFor(bot, 5)} botSize={5.2} start={4} seconds={60} />
          <BotOrbit x={77} y={29} size={21} bots={crewFor(bot, 8).slice(5)} botSize={4} start={9} reverse seconds={38} />
          <Bot bot={bot} size={14} x={67} y={22} d={2} mood="boot" />
        </div>
      );
    case "wall":
      return (
        <div className="dv-art dv-art--wall" aria-hidden="true">
          {BOT_IDS.map((id, index) => (
            <Bot
              key={id}
              bot={id}
              size={8.4}
              d={1 + (index % 6) * 0.5 + Math.floor(index / 6) * 0.7}
              mood={id === bot ? "boot" : "asleep"}
              motion={id === bot ? "hop" : "none"}
              className={id === bot ? "dv-wall-star" : "dv-wall-dim"}
            />
          ))}
        </div>
      );
    default:
      return (
        <div className="dv-art dv-art--portal" aria-hidden="true">
          <span className="dv-portal dv-in-zoom" style={d(1)} />
          <BotOrbit x={74.5} y={28.5} size={38} bots={crewFor(bot, 4)} botSize={6} start={4} seconds={70} />
          <Bot bot={bot} size={18} x={65.5} y={19.5} d={2} mood="boot" />
        </div>
      );
  }
}

/** Slide 01 of a talk: title, speaker and topic, with the speaker's bot as the star. */
export function TalkCover({
  title,
  topic,
  speaker,
  highlight,
  subtitle,
  cover = "portal",
}: {
  title: string;
  topic: string;
  speaker: Speaker;
  /** Part of the title painted in the speaker's color. */
  highlight?: string;
  subtitle?: string;
  cover?: CoverStyle;
}) {
  const dark = cover === "orbit" || cover === "wall";
  return (
    <SlideFrame className={`dv-talk-cover dv-talk-cover--${cover}`} tone={dark ? "dark" : cover === "portal" ? "glow" : "light"} footer={false}>
      <CoverArt style={cover} bot={speaker.bot} />
      <div className="dv-talk-cover-chips dv-in">
        <Chip tone="ink">{EVENT.name}</Chip>
        <Pill color={speakerColor(speaker)}>{topic}</Pill>
      </div>
      <h1 className="dv-display">{highlightTitle(title, highlight)}</h1>
      {subtitle && <p className="dv-lead">{subtitle}</p>}
      <div className="dv-talk-cover-speaker dv-in" style={d(3)}>
        <span className="dv-talk-cover-bot">
          <DevinBot bot={speaker.bot} />
        </span>
        <div>
          <strong>{speaker.name}</strong>
          <span>{speaker.role ?? "Speaker"}</span>
        </div>
        <span className="dv-talk-cover-rule" aria-hidden="true" />
        <span className="dv-talk-cover-place">{eventPlace}</span>
      </div>
    </SlideFrame>
  );
}

/** "Un gusto, soy…": a speaker card with the portrait when there is one, the bot otherwise. */
export function SpeakerIntro({ speaker, about }: { speaker: Speaker; about: string }) {
  const [first, ...rest] = speaker.name.split(" ");
  return (
    <SlideFrame className="dv-speaker">
      <div className={`dv-badge dv-in-zoom ${speaker.photo ? "dv-badge--photo" : ""}`} style={d(1)}>
        <div className="dv-badge-bar" aria-hidden="true">
          <DevinSymbol />
          <span>speaker.json</span>
          <Chip tone="live" color="green" className="dv-badge-live">
            en línea
          </Chip>
        </div>
        {speaker.photo ? (
          <>
            <img className="dv-badge-photo" src={speaker.photo} alt={`Retrato de ${speaker.name}`} draggable={false} />
            <Bot bot={speaker.bot} size={8} d={4} className="dv-badge-bot dv-badge-bot--small" motion="hop" />
          </>
        ) : (
          <Bot bot={speaker.bot} size={19} d={3} mood="boot" className="dv-badge-bot" />
        )}
        <span className="dv-badge-tag">
          <span>Speaker</span>
          {EVENT.date ?? EVENT.city}
        </span>
      </div>
      <div className="dv-speaker-text">
        <Eyebrow n="Hola">Un gusto, soy {firstName(speaker)}</Eyebrow>
        <h1 className="dv-display">
          {first}
          {rest.length > 0 && (
            <>
              {" "}
              <Accent>{rest.join(" ")}</Accent>
            </>
          )}
        </h1>
        <p className="dv-lead">{speaker.role ?? `Speaker · ${EVENT.name}`}</p>
        <p className="dv-speaker-about dv-in" style={d(3)}>
          {about}
        </p>
      </div>
    </SlideFrame>
  );
}

/** Placeholder for a slide whose title is decided but whose content is pending: the speaker's bot naps until someone asks for it. */
export function DraftSlide({ kicker, title, intro, speaker }: { kicker: string; title: string; intro: string; speaker: Speaker }) {
  return (
    <SlideFrame className="dv-draft">
      <Eyebrow>{kicker}</Eyebrow>
      <h2 className="dv-heading">{title}</h2>
      <div className="dv-draft-area dv-in" style={d(2)}>
        <Bot bot={speaker.bot} size={9} d={3} mood="asleep" motion="none" zzz className="dv-draft-bot" />
        <div className="dv-draft-text">
          <span className="dv-draft-tag">Contenido pendiente · {firstName(speaker)}</span>
          <p>{intro}</p>
        </div>
        <div className="dv-draft-prompt" aria-hidden="true">
          <span className="dv-draft-caret">›</span>
          Devin, armá la slide «{title}» con el kit
          <span className="dv-cursor" />
        </div>
      </div>
    </SlideFrame>
  );
}

/** Last slide of a talk: questions. The speaker's bot waits for them. */
export function ClosingSlide({ speaker, title }: { speaker: Speaker; title: string }) {
  return (
    <SlideFrame className="dv-closing" tone="dark" footer={false}>
      <Eyebrow n="Fin">{title}</Eyebrow>
      <h1 className="dv-display">
        ¿Preguntas<Accent>?</Accent>
      </h1>
      <p className="dv-lead">
        Gracias. Seguimos la conversación con <strong>{EVENT.hashtag}</strong>.
      </p>
      <div className="dv-closing-speaker dv-in" style={d(3)}>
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

export { HEX_PALETTE };
