# Retratos de speakers

Opcional. Un PNG con fondo transparente, recortado a medio cuerpo, de unos 900 × 1200 px, con nombre `<speaker.id>.png`.

Referencialo en `src/brand/speakers.ts`:

```ts
photo: "/speakers/<speaker.id>.png",
```

Subí solo retratos que la persona aprobó para publicar. `npm test` verifica que el archivo exista.
