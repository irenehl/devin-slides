<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->

## Slides

Para crear, completar o revisar charlas de Devin Slides, usá la skill
[`devin-slides`](.agents/skills/devin-slides/SKILL.md) (también enlazada en
`.claude/skills/devin-slides`). Incluye la estructura de cada charla, el kit visual
de Devin (hex, Inter + Geist Mono, logos oficiales), las slides desde imágenes, las
guías móviles y la verificación. El flujo para speakers está en
[CONTRIBUTING.md](CONTRIBUTING.md).

## Comandos

- `npm run typecheck`, `npm test` (vitest con `--maxWorkers=2`) y `npm run build` antes de abrir un PR.
- `npm run dev` levanta la app en modo local, sin Convex.
