import { speakers } from "../../brand/speakers";
import { defineTalk, imageSlides } from "../kit/talk";
import { DosLecturasSlide, PediseloSlide, PullRequestSlide, TresFormasSlide } from "./Slides";

/**
 * Example talk: it explains how to upload a talk while using every piece of
 * the kit (cards, steps, terminal, an exported image and a draft slide).
 * Copy this folder as the starting point for yours.
 */
export const tuCharlaDeck = defineTalk({
  slug: "tu-charla",
  title: "Subí tu charla a Devin Slides",
  description:
    "Cómo armar un deck para el meetup: las tres formas de subir tus slides, el recorrido del pull request y cómo pedirle a Devin que lo arme por vos.",
  topic: "Guía para speakers",
  speaker: speakers.organizacion,
  cover: "stack",
  highlight: "Devin Slides",
  subtitle: "Tres formas de llevar tu charla al meetup, de la idea al pull request.",
  about: "Organizamos los meetups de la comunidad y mantenemos este repositorio. Si querés hablar en el próximo, esta charla es para vos.",
  openingQuestion: {
    id: "tu-charla-formato",
    prompt: "¿Cómo vas a armar tu charla?",
    type: "single",
    options: [
      { id: "kit", label: "Con el kit de Devin Slides" },
      { id: "imagenes", label: "Exportando imágenes" },
      { id: "devin", label: "Se lo pido a Devin" },
      { id: "nose", label: "Todavía no sé" },
    ],
  },
  outline: [
    {
      slug: "tres-formas",
      title: "Tres formas de subir tus slides",
      kicker: "Elegí tu formato · 2:00",
      component: TresFormasSlide,
      guide: {
        intro: "Podés escribir tus slides con el kit de Devin Slides, subir imágenes exportadas de tu presentación o pedirle a Devin que arme el deck.",
        sections: [
          { title: "Kit de Devin Slides", body: "Componentes listos (SlideFrame, Cards, Steps, Terminal) que respetan la línea gráfica de Devin y el tema oscuro." },
          { title: "Imágenes exportadas", body: "PNG, JPG, WebP o SVG en public/talks/<slug>/, listadas con imageSlides()." },
          { title: "Pedíselo a Devin", body: "La skill devin-slides le enseña a Devin la estructura del repositorio y el kit." },
        ],
      },
      speakerNotes: { script: "Mostrá las tres opciones sin recomendar una sola: depende del tiempo de cada speaker.", timing: "2:00" },
    },
    {
      slug: "pull-request",
      title: "De un fork a la pantalla grande",
      kicker: "El recorrido · 2:00",
      component: PullRequestSlide,
      guide: {
        intro: "Cada charla entra al repositorio con un pull request. Cuando se integra, aparece en la biblioteca y en la agenda.",
        sections: [
          { title: "1. Fork y rama", body: "Una rama por charla." },
          { title: "2. Tu carpeta", body: "src/decks/<slug>/deck.ts con defineTalk(), y tu bot de Devin en src/brand/speakers.ts." },
          { title: "3. La agenda", body: "Importá el deck en src/decks/talks.ts." },
          { title: "4. Pull request", body: "CI corre typecheck, tests y build; la vista previa muestra el deck." },
        ],
        takeaway: "Todos los pasos están en CONTRIBUTING.md.",
      },
      speakerNotes: { script: "Recorré los cuatro pasos con el repositorio abierto si hay tiempo.", timing: "2:00" },
    },
    {
      slug: "pediselo-a-devin",
      title: "Vos ponés la idea. Devin arma el deck.",
      kicker: "Pedíselo a Devin · 2:00",
      component: PediseloSlide,
      guide: {
        intro: "Dale a Devin el tema, el público y la duración, y pedile que use la skill devin-slides. Vas a recibir un pull request para revisar.",
        takeaway: "Revisá el contenido como revisarías el código de alguien del equipo.",
      },
      speakerNotes: { script: "Si hay conexión, mostrá una sesión real de Devin con el prompt de la slide.", timing: "2:00" },
    },
    ...imageSlides("tu-charla", [
      {
        file: "slide-exportada.svg",
        title: "Una slide exportada como imagen",
        kicker: "Imágenes · 1:00",
        alt: "Esta slide es una imagen exportada desde otra herramienta, ubicada en public/talks/tu-charla/.",
        guide: {
          intro: "Si ya tenés tu presentación en otra herramienta, exportala a imágenes y listalas con imageSlides(). La guía y las encuestas siguen funcionando.",
        },
      },
    ]),
    {
      slug: "dos-lecturas",
      title: "La pantalla muestra. El teléfono explica.",
      kicker: "Dos lecturas · 1:30",
      component: DosLecturasSlide,
      guide: {
        intro: "Cada slide tiene dos lecturas: lo que se proyecta y la guía que el público lee en su teléfono.",
        sections: [
          { title: "guide.intro", body: "La idea principal, en una o dos frases." },
          { title: "guide.sections", body: "Pasos, ejemplos o detalles opcionales." },
          { title: "question", body: "Una encuesta que abrís en vivo desde el presentador." },
          { title: "speakerNotes", body: "Solo para vos: guion, tiempos y pies." },
        ],
      },
      question: {
        id: "tu-charla-duracion",
        prompt: "¿Cuánto debería durar una charla del meetup?",
        type: "poll",
        options: [
          { id: "diez", label: "10 minutos" },
          { id: "quince", label: "15 minutos" },
          { id: "veinte", label: "20 minutos" },
        ],
      },
      speakerNotes: { script: "Abrí la encuesta y comentá el resultado.", timing: "1:30", interaction: "Abrir encuesta de duración." },
    },
    {
      slug: "tu-proxima-slide",
      title: "Tu próxima slide",
      kicker: "Borrador · 0:30",
      guide: {
        intro: "Así se ve una slide sin componente: el título y la guía ya existen, el contenido queda pendiente. La biblioteca cuenta cuántas faltan.",
      },
      speakerNotes: { script: "Mostrá cómo se ve un borrador y cerrá.", timing: "0:30" },
    },
  ],
});
