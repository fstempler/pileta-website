# Pileta Estudio

Homepage responsive en React, Vite y Sass Modules. GSAP y ScrollTrigger animan las entradas. Lenis gestiona el desplazamiento y los enlaces internos.

## Desarrollo

Usá Node.js 22.12+ o 24, npm y curl.

```sh
npm ci
npm run dev
```

El primer inicio o build descarga Panchang y Roundo de Fontshare en public/fonts. Los siguientes usan la copia local. DM Sans se instala con npm.

## Producción

```sh
npm run build
npm run preview
```

Publicá el contenido de dist en la raíz del dominio. No hace falta servidor de aplicación.

## Pruebas

Después de compilar, instalá Chromium con `npx playwright-core install chromium` o definí CHROMIUM_PATH con la ruta de un ejecutable local. Ejecutá `npm test` para validar el layout, las imágenes, el acceso a Contacto y el control de la galería. Las capturas se guardan en qa-output.

## Contenido

Los datos de contacto, servicios y proyectos se editan en src/main.jsx. Sumergite baja a Contacto. Las consultas se abren en el cliente de correo. Los enlaces legales permiten solicitar los documentos por email hasta que estén disponibles sus URL.
