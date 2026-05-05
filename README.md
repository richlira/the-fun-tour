# The Fun Tour

The happiest way to discover London — a theatrical, marketing homepage for a London open-top bus tour with live West End performers.

Implementación directa del bundle exportado desde [Claude Design](https://claude.ai/design): HTML + CSS + componentes JSX renderizados en el navegador con React UMD y Babel standalone (sin build step).

## Estructura

```
.
├── index.html               # entry point
├── colors_and_type.css      # design tokens (brand, type scale, spacing)
├── homepage.css             # layout + componentes
├── components/              # JSX components (Nav, Hero, Marquee, Performers, Tours, Reviews, Footer)
└── assets/photography/      # imagery
```

## Preview local

```bash
npx serve . -p 3000
# abre http://localhost:3000
```

O simplemente abre `index.html` en un navegador moderno.

## Stack

- HTML estático
- CSS custom properties (sin preprocesador)
- React 18 + Babel standalone vía CDN
- Lucide icons vía CDN
- Fraunces (display) + Manrope (body) desde Google Fonts

## Deploy

Vercel detecta el sitio como estático automáticamente — sin `vercel.json` ni configuración extra.
