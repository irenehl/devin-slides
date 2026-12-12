import { useId, type CSSProperties } from "react";
import raw from "./otter.svg?raw";
import "./otter.css";

/*
 * Devin's otter, the official illustration from the devin.ai footer
 * (src/brand/otter.svg, unchanged). It is inlined so the slides can bring it
 * to life: the stack of bots on its head sways and the bots' screens flicker.
 */
const STACK_START = '<path d="M197.812 214.262';

function prepare(svg: string, suffix: string) {
  let out = svg
    // Every instance gets its own ids, so patterns and clips never collide.
    .replaceAll("_3396_14466", `_${suffix}`)
    .replace("<svg ", '<svg class="dv-otter-svg" aria-hidden="true" focusable="false" ')
    .replaceAll('fill="#C0F1FF"', 'fill="#C0F1FF" class="dv-otter-screen"');
  const start = out.indexOf(STACK_START);
  const end = start >= 0 ? out.indexOf("</g>", start) : -1;
  if (start >= 0 && end > start) {
    out = `${out.slice(0, start)}<g class="dv-otter-stack">${out.slice(start, end)}</g>${out.slice(end)}`;
  }
  return out;
}

export function Otter({ className = "", style, label }: { className?: string; style?: CSSProperties; label?: string }) {
  const suffix = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <span
      className={`dv-otter ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: prepare(raw, suffix) }}
    />
  );
}
