import type { Deck, SlideDefinition } from "../types";
import { EVENT } from "../../brand/event";
import { holdingCoverSlide } from "../kit/talk";
import { withSlideInfo } from "../kit/SlideInfo";
import { AfterSlide, AgendaSlide, DevinSlide, JoinSlide, SpeakSlide, WelcomeSlide } from "./EventSlides";

const deckTitle = "Bienvenida";
const total = "06";
const info = (n: number) => ({ deckTitle, number: String(n).padStart(2, "0"), total });

const slides: SlideDefinition[] = [
  holdingCoverSlide,
  {
    slug: "bienvenida",
    title: "Una noche para construir con Devin",
    kicker: "Bienvenida · 1:00",
    component: withSlideInfo(WelcomeSlide, info(1)),
    ambientMotion: true,
    guide: {
      intro: `Bienvenido a ${EVENT.name} ${EVENT.city}: charlas cortas de la comunidad sobre cómo trabajamos con Devin.`,
      takeaway: "Esta guía te acompaña toda la noche: cada charla tiene la suya.",
    },
    question: {
      id: "apertura-uso-devin",
      prompt: "¿Ya trabajaste con Devin?",
      type: "single",
      options: [
        { id: "diario", label: "Todos los días" },
        { id: "probando", label: "Lo estoy probando" },
        { id: "nada", label: "Todavía no" },
      ],
    },
    speakerNotes: { script: "Saludo, quién organiza y qué va a pasar hoy. Abrí la encuesta.", timing: "1:00" },
  },
  {
    slug: "que-es-devin",
    title: "Qué es Devin",
    kicker: "Contexto · 1:30",
    component: withSlideInfo(DevinSlide, info(2)),
    ambientMotion: true,
    guide: {
      intro: "Devin es un ingeniero de software con IA, creado por Cognition. Le das una tarea y trabaja en su propio entorno hasta abrir un pull request.",
      sections: [
        { title: "Su propia máquina", body: "Terminal, editor y navegador en la nube." },
        { title: "Pull requests", body: "Planifica, escribe código, corre pruebas y responde al review." },
        { title: "Donde ya trabajás", body: "Le pedís tareas desde las herramientas que tu equipo ya usa." },
        { title: "Aprende tu forma", body: "Knowledge y playbooks guardan las prácticas del equipo." },
      ],
      takeaway: "Cada charla muestra una forma concreta de trabajar con Devin.",
    },
    speakerNotes: {
      script: "Recorrido rápido, sin entrar en detalle: cada charla profundiza.",
      timing: "1:30",
      cues: ["Verificar nombres de funciones contra docs.devin.ai antes del evento."],
    },
  },
  {
    slug: "agenda",
    title: "La agenda de hoy",
    kicker: "Agenda · 1:00",
    component: withSlideInfo(AgendaSlide, info(3)),
    ambientMotion: true,
    guide: { intro: "Charlas de quince minutos. Al final, conversación y networking." },
    speakerNotes: { script: "Presentá a cada speaker por nombre, en orden.", timing: "1:00" },
  },
  {
    slug: "participa",
    title: "Participá desde tu teléfono",
    kicker: "Cómo participar · 0:45",
    component: withSlideInfo(JoinSlide, info(4)),
    ambientMotion: true,
    guide: {
      intro: "Cada charla tiene un QR para seguirla en el teléfono, con su guía y sus encuestas.",
      takeaway: "Usá las flechas para leer a tu ritmo y «Volver al vivo» para alcanzar al speaker.",
    },
    speakerNotes: { script: "Mostrá el QR en proyección mientras explicás.", timing: "0:45", interaction: "Mostrar QR en proyección." },
  },
  {
    slug: "habla-vos",
    title: "La próxima, hablás vos",
    kicker: "Comunidad · 0:45",
    component: withSlideInfo(SpeakSlide, info(5)),
    ambientMotion: true,
    guide: {
      intro: "Las slides de hoy viven en un repositorio abierto. Para dar una charla, hacé fork, agregá tu deck y abrí un pull request.",
      takeaway: "La guía completa está en CONTRIBUTING.md del repositorio.",
    },
    speakerNotes: { script: "Invitá a proponer charlas para la próxima edición.", timing: "0:45" },
  },
  {
    slug: "despues",
    title: "Después de las charlas",
    kicker: "Cierre · 0:30",
    component: withSlideInfo(AfterSlide, info(6)),
    ambientMotion: true,
    guide: { intro: `La conversación sigue. Compartí lo que te llevás con ${EVENT.hashtag}.` },
    speakerNotes: { script: "Invitá a la primera charla.", timing: "0:30" },
  },
];

export const eventDeck: Deck = {
  slug: "apertura",
  title: `${EVENT.name} ${EVENT.city}`,
  description: "La apertura del evento: bienvenida, qué es Devin, la agenda, cómo participar desde el teléfono y cómo proponer tu charla.",
  category: "Apertura",
  duration: "5 min",
  accent: "#317cff",
  firstSlideNumber: 0,
  slides,
};
