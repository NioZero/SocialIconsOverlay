# Twitch Overlay - Social Loop

Overlay HTML/CSS/JS para OBS Browser Source. Muestra una secuencia de tarjetas
de redes sociales con animaciones y tiempos configurables.

## Uso rapido
1) Abre `index.html` en OBS como Browser Source.
2) Asegura acceso a internet para las fuentes y CDN (Font Awesome y animate.css).
3) Ajusta tiempos y textos segun tus necesidades.

## Archivos principales
- `index.html`: estructura y textos de cada tarjeta.
- `styles.css`: estilos, colores y tipografias.
- `script.js`: logica del loop y animaciones.
- `AGENTS.md`: guia corta de mantenimiento.

## Ajustes frecuentes
- Duracion del loop: edita `runSequence(2, 600)` en `script.js`.
- Colores por red: edita `--accent` en `styles.css`.
- Animaciones: cambia las clases animate.css en `script.js`.

## Dependencias CDN
Se cargan desde CDN:
- Font Awesome
- animate.css

Si quieres funcionamiento offline, descarga esos archivos y cambia los enlaces en `index.html`.
