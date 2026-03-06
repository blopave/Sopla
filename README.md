# Sopla — Encontrá tu viento

**Version:** 1.0
**Date:** Marzo 2026

Landing page para Sopla, plataforma de spots de deportes acuáticos de viento en Sudamérica.

## Cómo correr

### Opción 1 — Servidor local (recomendado)
```bash
python3 -m http.server 8000
# o: npx serve .
# o: VS Code Live Server extension
```

### Opción 2 — Abrir directamente
Abrir `index.html` en el navegador. Las fuentes requieren conexión a internet (Google Fonts).

## Estructura del proyecto

```
sopla/
├── index.html          ← HTML semántico, links a css/ y js/
├── README.md           ← Este archivo
├── css/
│   └── styles.css      ← Todos los estilos, organizados por sección
├── js/
│   └── main.js         ← Interactividad: dropdown, spots, parallax
├── img/                ← Imágenes (actualmente usa Unsplash CDN)
└── docs/
    ├── CHANGELOG.md    ← Historial de versiones
    └── DECISIONES.md   ← Decisiones de diseño
```

## Stack técnico

- HTML5 semántico
- CSS3 (custom properties, clamp, grid, backdrop-filter)
- JavaScript vanilla (ES5+ compatible, IIFE pattern)
- Google Fonts: Syne, Instrument Serif, Outfit, JetBrains Mono
- Sin dependencias externas

## Sistema tipográfico

| Rol | Fuente | Peso | Uso |
|---|---|---|---|
| Brand / Headings | Syne | 800 | Logo, títulos de sección, "Encontrá" |
| Emocional | Instrument Serif | Italic | "viento", acentos editoriales |
| UI / Cuerpo | Outfit | 200–700 | Textos, conectores, botones |
| Data / Meta | JetBrains Mono | 400–500 | Datos de viento, tags, metadata |

## Paleta de color

| Nombre | Hex | Uso |
|---|---|---|
| Deep | `#0B1D2E` | Background hero |
| Surface | `#111D2B` | Background resultados |
| Card | `#15232F` | Cards de spots |
| Teal | `#2EC4B6` | Acentos, CTAs |
| Sand | `#FAFAF7` | Texto principal |
| Wind Good | `#43B581` | Condiciones buenas |
| Wind Mid | `#F5A623` | Condiciones medias |
| Wind Low | `#94A3B8` | Condiciones bajas |
