/**
 * One source for the event facts shown on covers, the library, the audience
 * guide and the agenda. Edit this file for your own meetup: optional fields
 * that stay empty are simply not shown.
 */
export type EventInfo = {
  /** Product the community gathers around. */
  brand: string;
  name: string;
  edition: string;
  city: string;
  venue?: string;
  /** Short date for covers, e.g. "14 mar 2027". */
  date?: string;
  /** Long date for the library footer, e.g. "Sábado 14 de marzo de 2027". */
  dateLong?: string;
  hashtag: string;
  organizer?: string;
  /** Public repository where speakers open their pull request. */
  repo?: string;
  site: string;
};

export const EVENT: EventInfo = {
  brand: "Devin",
  name: "Devin Community",
  edition: "Meetup",
  city: "San Salvador",
  hashtag: "#DevinCommunity",
  site: "https://devin.ai",
};

/** "San Salvador · Sede · 14 mar 2027", skipping what is not set yet. */
export const eventPlace = [EVENT.city, EVENT.venue, EVENT.date].filter(Boolean).join(" · ");
