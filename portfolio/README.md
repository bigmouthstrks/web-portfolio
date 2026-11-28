# Portafolio

Sitio estático en Angular, en inglés (por defecto) y español, con modo claro (por defecto) y oscuro.

- Textos: `src/app/content.ts`
- Estructura: `src/app/app.html`
- Estilos: `src/styles.css`

```bash
npm install
npm start      # http://localhost:4200
npm test
npm run build  # dist/portfolio/browser
```

Se publica en Vercel; las cabeceras de seguridad y caché están en `vercel.json`. No usa variables de entorno.
