# Logos de Devin

Archivos oficiales descargados de [devin.ai/brand](https://devin.ai/brand) (brand kit «Cognition and Devin Brand Kit»), sin modificar:

| Archivo | Original | Uso |
| --- | --- | --- |
| `devin-primary-logo.svg` | `Devin/SVG/Devin_Primary_Logo.svg` | Símbolo + wordmark sobre fondo claro |
| `devin-primary-logo-light.svg` | `Devin/SVG/Devin_Primary_Logo_Light.svg` | Símbolo + wordmark sobre fondo oscuro |
| `devin-wordmark.svg` | `Devin/SVG/Devin_Wordmark.svg` | Wordmark sobre fondo claro |
| `devin-wordmark-light.svg` | `Devin/SVG/Devin_Wordmark_Light.svg` | Wordmark sobre fondo oscuro |
| `devin-symbol.svg` | `Devin/SVG/Devin_Symbol.svg` | Símbolo sobre fondo claro |
| `devin-symbol-light.svg` | `Devin/SVG/Devin_Symbol_Light.svg` | Símbolo sobre fondo oscuro |

`src/brand/Hex.tsx` reproduce el trazado de `devin-symbol.svg` en `currentColor` para íconos chicos, y `public/favicon.svg` usa el mismo trazado.

No los recolorees, rotes, deformes ni les agregues efectos. Para la versión vigente o para otros formatos, descargá el kit completo desde devin.ai/brand.

## Bots de Devin (`bots/`)

Los 24 bots de Devin tal como los publica devin.ai (`https://devin.ai/assets/images/bots/<id>.plastic.idle.webp` y `<id>.plastic.webp`), sin modificar:

- `<id>.webp`: el bot con los ojos encendidos.
- `<id>.off.webp`: el mismo bot con los ojos apagados. Superponer las dos versiones permite que parpadee, se duerma o se encienda.

La lista de bots, sus nombres y su color está en `src/brand/bots.ts`. Cada speaker elige un bot que nadie más use. No los recolorees ni los redibujes: si necesitás otro color, elegí otro bot.

## Nutria de Devin (`src/brand/otter.svg`)

Ilustración oficial de la nutria de Devin, tomada del footer de https://devin.ai (`/assets/images/footer/otter.svg`). Se usa sin modificar; `src/brand/Otter.tsx` la inserta en línea para animar la torre de bots y sus pantallas.
