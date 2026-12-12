# Sistema visual de Devin Slides

Tokens tomados de devin.ai (tema claro y oscuro del sitio) y logos oficiales de devin.ai/brand.

## Lienzo (`src/decks/slides.css`)

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--slide-bg` | `#fcfcfc` | `#141414` | Fondo |
| `--slide-fg` | `#191919` | `#f2f2f2` | Texto principal |
| `--slide-muted` | `#6b6b6b` | `#8f8f8f` | Texto secundario, eyebrows |
| `--slide-soft-fg` | `#3a3a3a` | `#d4d4d4` | Cuerpo sobre superficies |
| `--slide-surface` | `#f5f5f5` | `#1c1c1c` | Tarjetas |
| `--slide-elevated` | `#ffffff` | `#1f1f1f` | Ventanas, terminal |
| `--slide-border` | `#e6e6e6` | `#2b2b2b` | Bordes finos |
| `--slide-blue` | `#317cff` | `#49b0ff` | Acento (uno por slide) |
| `--slide-mist` | `#d6e4ff` | `#1d2b44` | Azul suave: rellenos, barras |
| `--slide-sky` / `green` / `coral` / `lavender` / `orange` | `#5dcfee` `#10b552` `#ff5833` `#a59dff` `#f58e3a` | | Colores del sitio de Devin (con variantes `*-text` legibles) |
| `--slide-gradient` | verde → naranja → violeta | | Degradé de Devin (`<Accent color="gradient">`) |
| `--talk` | color del bot del speaker | | Acento de cada charla |
| `--slide-sans` | Inter Variable | | Todo el texto |
| `--slide-mono` | Geist Mono Variable | | Eyebrows, pills, código, números |

Son los colores de devin.ai: no agregues otros ni colores de otras marcas.

Devin.ai usa Skandia (tipografía comercial) para títulos; acá se usa Inter, que el propio sitio usa en el producto. No embebas Skandia.

## Tipografía (clases del kit)

| Clase | Tamaño | Uso |
| --- | --- | --- |
| `dv-display` | 6.2cqw, peso 560, tracking −0.05em | Portadas, una frase grande |
| `dv-heading` | 4.1cqw, peso 560, tracking −0.042em | Título de slide |
| `dv-lead` | 1.7cqw, `--slide-muted` | Bajada |
| `dv-eyebrow` (`<Eyebrow>`) | 1.05cqw, mono, mayúsculas | Momento · tiempo |
| `dv-accent` | color `--slide-blue` | Resaltar dos o tres palabras |

## Componentes (`src/decks/kit/layouts.tsx`)

- `SlideFrame` — lienzo 16:9 con barra superior, footer (bot y nombre del speaker, número) y barra de progreso. `tone`: `light`, `dark` (grilla de puntos y brillos) o `glow` (manchas pastel que se mueven).
- `Eyebrow`, `Accent` (`color`: `talk`, un color de la paleta o `gradient`), `Pill`, `Chip` (`ink`, `outline`, `live`, `soft`), `LiveDot`.
- `Bot` — un bot oficial posicionado (`x`, `y`, `size` en cqw), con `mood` (`awake`, `asleep`, `boot`), `motion` (`float`, `sway`, `hop`), `rotate` y `zzz`. `BotOrbit` — bots girando alrededor de un centro.
- `Cards`, `Columns`, `Steps`, `Timeline` (bots que se encienden en secuencia), `Terminal` (líneas que se tipean), `Window`, `Checks` (CI que se pone en verde), `Bars` (encuesta).
- `ImageSlide` / `imageSlides()` — slides exportadas como imagen.
- Slides fijas que arma `defineTalk`: `HoldingCoverSlide`, `TalkCover` (`cover`: `portal`, `stack`, `peek`, `orbit`, `wall`), `SpeakerIntro`, `DraftSlide`, `ClosingSlide`.
- `d(n)` escalona las entradas (`dv-in`, `dv-in-zoom`, `dv-in-pop`, `dv-in-left`, `dv-in-up`, `dv-type`). El movimiento continuo solo corre en el escenario activo con `ambientMotion: true`; las miniaturas quedan quietas y `prefers-reduced-motion` lo apaga todo.

## La nutria (`src/brand/Otter.tsx`)

La ilustración oficial de Devin (footer de devin.ai, `src/brand/otter.svg`, sin modificar). `<OtterArt x y w />` la ubica en una slide, animada. Usala con moderación: ya está en la portada de espera, en el cierre de la apertura y en el footer del sitio. No la recolorees, no la recortes ni dibujes otras poses.

**Solo la nutria y los bots.** No agregues fotos, collages ni ilustraciones de otras fuentes, y no satures: una figura protagonista por slide.

## Bots de Devin (`src/brand/bots.ts`)

Los 24 bots oficiales de devin.ai, en `public/brand/bots/` (con ojos y sin ojos, para parpadear, dormir y encenderse). `DevinBot` los dibuja; `BOTS[id].color` es el color de su cuerpo.

- Cada speaker tiene un bot único; `decks.test.ts` lo verifica. Su color es `--talk` en toda su charla.
- El bot es decorativo: el nombre va siempre en texto visible.
- Los participantes reciben un bot aleatorio estable (`createBot(seed)`).
- No los recolorees, recortes ni dibujes bots nuevos.

## Solo Devin

**Solo Devin.** En las slides y en el sitio no van otras marcas, logos, nombres de productos ni colores fuera de la paleta de Devin. `decks.test.ts` verifica que cada speaker use un bot oficial.

## Logos (`src/brand/Brand.tsx`)

- `DevinLogo` (símbolo + wordmark) y `DevinWordmark`. Cambian solos a la versión clara en tema oscuro.
- `DevinSymbol` (`src/brand/Hex.tsx`) dibuja el símbolo oficial en `currentColor`, para íconos chicos.
- Archivos originales en `public/brand/`, descargados de devin.ai/brand. No los recolorees, rotes, deformes ni les agregues efectos.

## Composición

- Márgenes: 6cqw a los lados, 5.2cqw arriba. El footer ocupa la franja inferior (2.5cqw).
- Un acento azul por slide. El resto, tinta y grises.
- Bordes de 0.08cqw, radio `--dv-radius` (0.9cqw) en tarjetas, 0.6cqw en pills.
- Si una slide es solo texto, que sea una frase grande, no un párrafo.
