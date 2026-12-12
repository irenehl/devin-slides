import type { CSSProperties } from "react";
import { BOTS, botSrc, type BotId } from "./bots";
import "./bots.css";

/**
 * awake: eyes on, blinking now and then · asleep: eyes off ·
 * boot: eyes off, then they light up (on slides, at the entrance delay).
 */
export type BotMood = "awake" | "asleep" | "boot";

/** One of Devin's bots: two stacked images, so it can blink, sleep and boot up. */
export function DevinBot({
  bot,
  mood = "awake",
  className = "",
  style,
  label,
}: {
  bot: BotId;
  mood?: BotMood;
  className?: string;
  style?: CSSProperties;
  /** Accessible name; leave it out when the bot is decoration. */
  label?: string;
}) {
  return (
    <span
      className={`dv-devinbot dv-devinbot--${mood} ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-bot={bot}
    >
      <img src={botSrc(bot, "off")} alt="" draggable={false} decoding="async" />
      <img className="dv-devinbot-eyes" src={botSrc(bot, "on")} alt="" draggable={false} decoding="async" />
    </span>
  );
}

export const botName = (bot: BotId) => BOTS[bot].name;
