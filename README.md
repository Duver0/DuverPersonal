# DuverPersonal

Portafolio personal construido con React, Vite y Tailwind. Preparado para trabajar con Bun como package manager y desplegarse en GitHub Pages.

## Requisitos

- [Bun](https://bun.sh/) >= 1.1
- Node 18+ (solo si prefieres npm/pnpm)

## Scripts clave (con Bun)

- `bun install` – instala dependencias.
- `bun run dev` – levanta el servidor de desarrollo (Vite) en `http://localhost:5173`.
- `bun run build` – genera la carpeta `dist` lista para producción.
- `bun run preview` – sirve el build de producción de forma local.
- `bun run deploy` – compila con el `base` apuntando a `/DuverPersonal/` y publica `dist` en la rama `gh-pages` usando `gh-pages`.

> Si necesitas otro subdirectorio diferente a `/DuverPersonal/`, redefine `VITE_BASE_PATH` al ejecutar el script (`VITE_BASE_PATH=/tu/ruta bun run deploy`) o ajusta la variable directamente en `package.json`.

## Despliegue en GitHub Pages

### Opción automatizada (recomendada)

El repositorio incluye el workflow `.github/workflows/deploy.yml`. Cada push a `main` (o ejecución manual) hará:

1. `bun install` + `bun run build` con `VITE_BASE_PATH=/DuverPersonal/`.
2. Empaquetará `dist/` como artifact y lo publicará usando `actions/deploy-pages`.
3. Solo necesitas dejar Settings → Pages → Source = “GitHub Actions”; GitHub servirá el artifact generado sin requerir una rama dedicada.

### Opción manual

1. Cambia temporalmente Settings → Pages → Source = “Deploy from a branch” y selecciona `gh-pages`.
2. Ejecuta `bun run deploy`; el script compila el sitio y sube el contenido de `dist` a `gh-pages`.
3. Vuelve a “GitHub Actions” cuando quieras retomar el pipeline automatizado.

## Dónde está cada cosa

```
src/
  App.jsx          Orden de las secciones de la página
  content/         Textos y datos (empieza por profile.js)
  sections/        Una sección de la web por archivo (Archivo/ = proyectos)
  components/
    layout/        Menú, barra superior, índice lateral, botón de tema
    ui/            Piezas reutilizables (botones, textos, iconos)
  hooks/           Lógica compartida (tema, filtro, scroll)
  styles/          CSS por tema; tokens.css = colores y tamaños
  data/            projects.json (generado, no editar)
  assets/          Imágenes
cv/                Fuente editable de la hoja de vida
public/            CV, favicon y fuentes
scripts/           Sincronización de proyectos desde GitHub
```

| Quiero cambiar… | Archivo |
| --- | --- |
| Experiencia, resumen, contacto | `src/content/profile.js` |
| Colores o tamaños | `src/styles/tokens.css` |
| El menú | `src/content/secciones.js` |
| El CV | `cv/cv.html`, y exportarlo a `public/DuverBetancurCV.pdf` |
