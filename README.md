# Web Gamer

Sitio web estático creado con Astro y componentes React. Este repositorio contiene la versión de desarrollo del proyecto "Web Gamer" (landing/Catalogo) lista para ejecutar localmente y desplegar.

## Tecnologías

- **Framework:** Astro
- **UI:** React
- **CSS:** Tailwind (configurada como plugin)

## Requisitos

- Node.js >= 22.12.0
- Git (para clonar/pujar)

## Instalación

Desde la raíz del proyecto, ejecuta:

```powershell
npm install
```

## Ejecutar en desarrollo

Inicia el servidor de desarrollo:

```powershell
npm run dev
```

El sitio por defecto se servirá en `http://localhost:4321` (o el puerto que indique Astro).

## Construir y previsualizar

```powershell
npm run build
npm run preview
```

## Estructura del proyecto

- `public/` — Archivos estáticos (imágenes, favicon, etc.)
- `src/assets/` — Imágenes y activos
- `src/components/` — Componentes React / Astro (`Catalog.tsx`, `Header.tsx`, `Footer.tsx`, etc.)
- `src/layouts/` — Layouts (`Layout.astro`)
- `src/pages/` — Páginas del sitio (`index.astro`, `catalog.astro`)
- `astro.config.mjs`, `package.json`, `tsconfig.json` — Configuración del proyecto

## Deploy

Puedes desplegar el build estático (`./dist`) en cualquier servicio de hosting estático (Netlify, Vercel, GitHub Pages, etc.). Para Vercel o Netlify, conecta el repositorio y configura el comando de build: `npm run build` y la carpeta de salida `dist`.

## Contribuir

1. Haz fork o clona el repositorio.
2. Crea una rama: `git checkout -b feature/mi-cambio`.
3. Haz cambios, commitea y abre un Pull Request.

## Licencia

Este proyecto no incluye una licencia explícita. Añade un `LICENSE` si quieres permitir usos específicos.

---

Si quieres, puedo generar también una guía de despliegue para Vercel/Netlify o añadir badges y un `LICENSE`. ¿Qué prefieres que haga a continuación?
