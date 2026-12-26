# Club de Remo Chapela

Web del [Club de Remo Chapela](https://chapelacr.netlify.app/): presentación, calendario de
competiciones, resultados, equipo, galería, merchandising y formularios de contacto y de socios.

Hecha con React 19, React Router y Vite. No tiene backend: los textos y listados están en
`src/components/Data`, los formularios abren el cliente de correo del usuario (`mailto:`) y las
fotos de la galería se leen de Firebase Storage.

## Puesta en marcha

Requiere Node 24 (`.nvmrc`).

```bash
npm ci
npm start        # http://localhost:3000
npm test
npm run build    # genera la carpeta build/
npm run preview  # sirve build/ en local
```

## Galería (Firebase Storage)

1. Crea un proyecto en Firebase con una aplicación web y activa Storage.
2. Sube las fotos a las carpetas `femenina/`, `ligaa/` y `ligab/`, con los nombres que figuran en
   `src/components/Data/ImageList.json`.
3. Permite la lectura pública de esas carpetas en las reglas de Storage.
4. Copia `.env.example` a `.env.local` y rellena las variables `REACT_APP_FIREBASE_*`.

Los valores se incrustan al compilar, así que tienen que estar definidos en el equipo o servicio
que ejecuta `npm run build`. Sin ellos la web funciona igual, pero la galería avisa de que no está
disponible.

## Despliegue

Netlify sirve la carpeta `build/`. `public/_redirects` envía todas las rutas a `index.html` para que
funcionen al abrirlas o recargarlas directamente.
