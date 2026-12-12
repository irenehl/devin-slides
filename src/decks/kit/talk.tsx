import type { ComponentType } from "react";
import type { Question } from "../../live/types";
import { speakerColor, type Speaker } from "../../brand/speakers";
import { EVENT } from "../../brand/event";
import type { Deck, SlideDefinition } from "../types";
import { ClosingSlide, DraftSlide, HoldingCoverSlide, ImageSlide, SpeakerIntro, TalkCover, type CoverStyle } from "./layouts";
import { withSlideInfo } from "./SlideInfo";

/** Slide 00, shared by every deck. No poll and outside the talk's time. */
export const holdingCoverSlide: SlideDefinition = {
  slug: "espera",
  title: `${EVENT.name} ${EVENT.edition}`,
  kicker: "Antes de empezar · Fuera del tiempo de charla",
  component: HoldingCoverSlide,
  ambientMotion: true,
  guide: {
    intro: `Bienvenido a ${EVENT.name} ${EVENT.city}. La charla empieza en unos minutos.`,
    takeaway: "Cuando empiece, esta guía cambia sola con cada slide.",
  },
  speakerNotes: {
    script: "Dejá esta portada mientras entra el público. Al comenzar, avanzá a la slide 01.",
    timing: "Espera · fuera del tiempo de exposición",
    cues: ["Empezar a contar el tiempo al pasar a la slide 01."],
  },
};

/**
 * One slide of a talk's outline. Without `component` it renders as a
 * DraftSlide (title + pending area). To build the real slide, write a
 * component with <SlideFrame> and pass it here; slug, title and guide stay.
 */
export type OutlineSlide = Omit<SlideDefinition, "component" | "guide"> & {
  guide: SlideDefinition["guide"];
  component?: ComponentType;
};

export type TalkInput = {
  slug: string;
  title: string;
  description: string;
  /** What the talk is about, in a few words; shown as the category and the cover pill. */
  topic: string;
  speaker: Speaker;
  /** Cover look for slide 01: portal, stack, peek, orbit or wall. Pick one the other talks don't use. */
  cover?: CoverStyle;
  /** Part of the title painted with the Devin gradient on the cover, e.g. "Devin Slides". */
  highlight?: string;
  /** One line under the title on the cover. */
  subtitle?: string;
  duration?: string;
  /** What the speaker says about themselves on slide 02. */
  about: string;
  /** Optional poll on the talk cover (slide 01). */
  openingQuestion?: Question;
  outline: OutlineSlide[];
  /** Optional overrides for the fixed slides. */
  coverComponent?: ComponentType;
  speakerComponent?: ComponentType;
  closingComponent?: ComponentType;
};

/**
 * Builds a talk deck: 00 shared cover, 01 talk cover, 02 speaker,
 * the outline, and a closing slide for questions.
 */
export function defineTalk(talk: TalkInput): Deck {
  const { speaker } = talk;
  const total = String(talk.outline.length + 3).padStart(2, "0");
  const accent = speakerColor(speaker);
  const info = (index: number) => ({
    deckTitle: talk.title,
    speaker,
    accent,
    number: String(index).padStart(2, "0"),
    total,
  });

  const Cover = talk.coverComponent ?? (() => <TalkCover title={talk.title} topic={talk.topic} speaker={speaker} highlight={talk.highlight} subtitle={talk.subtitle} cover={talk.cover} />);
  const Intro = talk.speakerComponent ?? (() => <SpeakerIntro speaker={speaker} about={talk.about} />);
  const Closing = talk.closingComponent ?? (() => <ClosingSlide speaker={speaker} title={talk.title} />);

  const slides: SlideDefinition[] = [
    holdingCoverSlide,
    {
      slug: "portada",
      title: talk.title,
      kicker: `${speaker.name} · 0:30`,
      component: withSlideInfo(Cover, info(1)),
      ambientMotion: true,
      guide: {
        intro: talk.description,
        takeaway: "Seguí la charla desde acá. Usá las flechas para leer a tu ritmo y «Volver al vivo» para alcanzar al presentador.",
      },
      ...(talk.openingQuestion ? { question: talk.openingQuestion } : {}),
      speakerNotes: { script: "Presentá el título y abrí la encuesta si la hay.", timing: "0:30" },
    },
    {
      slug: speaker.id,
      title: speaker.name,
      kicker: "Sobre mí · 0:30",
      component: withSlideInfo(Intro, info(2)),
      ambientMotion: true,
      guide: { intro: talk.about },
      speakerNotes: { script: "Una frase sobre quién sos y por qué te importa este tema.", timing: "0:30" },
    },
    ...talk.outline.map(({ component, ...slide }, index): SlideDefinition => {
      const Draft = () => <DraftSlide kicker={slide.kicker} title={slide.title} intro={slide.guide.intro} speaker={speaker} />;
      return {
        ambientMotion: true,
        ...slide,
        component: withSlideInfo(component ?? Draft, info(index + 3)),
        ...(component ? {} : { draft: true }),
      };
    }),
    {
      slug: "preguntas",
      title: "¿Preguntas?",
      kicker: "Cierre · preguntas",
      component: withSlideInfo(Closing, info(talk.outline.length + 3)),
      ambientMotion: true,
      guide: {
        intro: `Gracias por acompañar a ${speaker.name}. Si te quedó una pregunta, este es el momento.`,
        takeaway: `La conversación sigue después de las charlas con ${EVENT.hashtag}.`,
      },
      speakerNotes: { script: "Abrí preguntas del público. Cerrá agradeciendo y presentando a quien sigue.", timing: "Preguntas" },
    },
  ];

  return {
    slug: talk.slug,
    title: talk.title,
    description: talk.description,
    category: talk.topic,
    duration: talk.duration ?? "15 min",
    accent,
    speaker,
    firstSlideNumber: 0,
    slides,
  };
}

export type ImageOutlineInput = Omit<OutlineSlide, "component" | "guide" | "slug" | "kicker"> & {
  /** File name inside public/talks/<folder>/, e.g. "slide-03.png". */
  file: string;
  /** Defaults to a slug made from the file name. */
  slug?: string;
  kicker?: string;
  /** Text read on stage; also the image's alternative text. */
  alt?: string;
  guide?: SlideDefinition["guide"];
  fit?: "contain" | "cover";
};

/** URL of an exported slide image under public/talks/<folder>/. */
export const talkImage = (folder: string, file: string) => `/talks/${folder}/${file}`;

/**
 * Outline entries for a deck exported as images (a PDF or any presentation
 * tool, exported to PNG). Each image becomes one slide; the guide
 * on the phone still comes from `guide` (or the title when there is none).
 */
export function imageSlides(folder: string, images: ImageOutlineInput[]): OutlineSlide[] {
  return images.map(({ file, slug, kicker, alt, guide, fit, ...rest }, index) => {
    const src = talkImage(folder, file);
    const Image = () => <ImageSlide src={src} alt={alt ?? rest.title} fit={fit} />;
    Image.displayName = `ImageSlide(${src})`;
    return {
      ...rest,
      slug: slug ?? file.replace(/\.[a-z0-9]+$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      kicker: kicker ?? `Slide ${String(index + 3).padStart(2, "0")}`,
      guide: guide ?? { intro: alt ?? rest.title },
      component: Image,
    };
  });
}
