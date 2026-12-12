import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import defs from "./source/defs.svg?raw";
import slides from "./source/slides.json";
import "./source/josue.css";
import "./frame.css";

/*
 * «Devin for Solo Founders», by Josué López, exactly as published on
 * devin.byjosue.dev: the original 1920×1080 slides (HTML, CSS, fonts,
 * illustrations and demo videos), scaled to whatever stage shows them.
 * The source lives in ./source and public/talks/devin-for-solo-founders.
 */

const WIDTH = 1920;
const TOTAL = slides.length;
const SYMBOL = '<svg viewBox="0 0 71 80"><use href="#dsym" width="71" height="80"/></svg>';

/** The original deck keeps its otters, bots and symbols in one hidden <svg>; slides <use> them. */
export function ensureDefs() {
  if (typeof document === "undefined" || document.getElementById("jl-defs")) return;
  const holder = document.createElement("div");
  holder.id = "jl-defs";
  holder.setAttribute("aria-hidden", "true");
  holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  holder.innerHTML = defs;
  document.body.appendChild(holder);
}

/** Same top and bottom bars the original script adds to every slide. */
function chrome(index: number) {
  const number = String(index + 1).padStart(2, "0");
  const total = String(TOTAL).padStart(2, "0");
  return (
    `<div class="ch-top"><div class="l">${SYMBOL}<span>Devin Meetup · El Salvador</span></div><div class="r">Devin for Solo Founders</div></div>` +
    `<div class="ch-bot"><div class="l"><b>Josué López</b><span>Ai Labs</span><span>byjosue.dev</span></div><div class="cnt">${number} <span>/ ${total}</span></div></div>`
  );
}

function parseStyle(style: string): CSSProperties {
  return Object.fromEntries(
    style
      .split(";")
      .map((rule) => rule.split(":").map((part) => part.trim()))
      .filter(([key, value]) => key && value)
      .map(([key, value]) => [key.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase()), value]),
  ) as CSSProperties;
}

/** The demo slide: cards pick which recorded clip plays, like the original. */
function wireDemoCards(root: HTMLElement) {
  const video = root.querySelector<HTMLVideoElement>("#demoVideo");
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".dcard"));
  if (!video || cards.length === 0) return () => {};
  const field = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
  const pick = (card: HTMLElement, play: boolean) => {
    for (const other of cards) {
      other.classList.toggle("on", other === card);
      other.setAttribute("aria-current", other === card ? "true" : "false");
    }
    const src = card.getAttribute("data-src") ?? "";
    if (video.getAttribute("src") !== src) {
      video.pause();
      video.setAttribute("src", src);
      video.load();
    }
    const set = (id: string, value: string | null) => {
      const el = field(id);
      if (el) el.textContent = value ?? "";
    };
    set("vcN", String(Number(card.getAttribute("data-i")) + 1).padStart(2, "0"));
    set("vcT", card.getAttribute("data-t"));
    set("vcC", card.getAttribute("data-c"));
    set("vcD", card.getAttribute("data-d"));
    if (play) video.play().catch(() => {});
  };
  const handlers = cards.map((card) => {
    const onClick = (event: Event) => {
      event.stopPropagation();
      pick(card, true);
    };
    const onKey = (event: KeyboardEvent) => event.stopPropagation();
    card.addEventListener("click", onClick);
    card.addEventListener("keydown", onKey);
    return () => {
      card.removeEventListener("click", onClick);
      card.removeEventListener("keydown", onKey);
    };
  });
  pick(cards[0], false);
  return () => {
    video.pause();
    handlers.forEach((off) => off());
  };
}

function JosueSlide({ index }: { index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [live, setLive] = useState(false);
  const slide = slides[index];

  useLayoutEffect(() => {
    ensureDefs();
    const el = root.current;
    if (!el) return;
    // Animations only play on a live stage; thumbnails show the finished slide.
    setLive(Boolean(el.closest(".active-stage")));
    const update = () => setScale(el.clientWidth / WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    return el ? wireDemoCards(el) : undefined;
  }, []);

  return (
    <div ref={root} className={`jl ${live ? "jl-live" : "jl-static"}`}>
      <div className="jl-stage" style={{ transform: `scale(${scale})` }}>
        <section
          className={`${slide.className} active`}
          style={parseStyle(slide.style)}
          aria-label={`Slide ${index + 1} de ${TOTAL}`}
          dangerouslySetInnerHTML={{ __html: slide.html + chrome(index) }}
        />
        <div className="jl-bar" style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>
    </div>
  );
}

/** One React component per original slide (1-based, like the site's #1…#12). */
export function josueSlide(number: number) {
  const Slide = () => <JosueSlide index={number - 1} />;
  Slide.displayName = `JosueSlide(${number})`;
  return Slide;
}

export const josueSlideMeta = slides.map((slide) => ({ time: slide.time, notes: slide.notes }));
