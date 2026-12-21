# 2026-12-20 Propuesta 1: Tablero y Tiquete

Quien: Maikol (con Claude). Pendiente: WEB-13.

## Que se hizo

- Cuatro agentes de diseno propusieron, sin tocar codigo, un rediseno cada uno. Maikol pidio implementarlas
  una por una, empezando por "Tablero y Tiquete". Ver [[DECISIONES#Cuatro propuestas de rediseno en la carpeta propuestas]].
- Primero se hizo en la rama local `propuesta-1-tablero-tiquete`. Para que el equipo la pueda ver, se copio a
  `propuestas/1-tablero-tiquete/` en `main`, con un aviso amarillo arriba y `noindex`. Indice de las cuatro en
  `propuestas/index.html`: https://voiinescu.github.io/hgprok-sitio-web/propuestas/
- `index.html` y `css/sitio.css` rehechos con dos materiales: el tablero de pano con letras blancas (portada,
  negocios, videos, contacto) y el tiquete de papel con letra monoespaciada (diferencias y perfiles). Detalle en
  [[SITIO#Diseno]].
- Portada: "Un POS para cada ___" con siete negocios que cambian solo con CSS, un tiquete sincronizado con lo
  que cada uno enciende, y al final "negocio".
- Los 40 negocios: un tablero numerado 01 a 40; cada negocio abre su tiquete de perfil. Se genera con
  `herramientas/generar-perfiles.py` desde `CatalogoPerfilesNegocio.cs` del POS.
- Diferencias en un solo tiquete con un ejemplo de venta anulada con sello; modulos como indice de diez
  capitulos; ediciones como habladores de gondola; contacto con siete letreros por familia que abren WhatsApp con
  el mensaje escrito; barra fija de WhatsApp en celular.
- Politica de datos: numerales grandes al margen, tabla en letra de tiquete y sello "Nunca te pediremos claves".
  El texto no cambio.

## Diferencias con lo que propuso el agente

- Letras del sistema en vez de Archivo e IBM Plex Mono, por la regla de no cargar nada de otros sitios
  ([[DECISIONES#Letras del sistema para el tablero y el tiquete]]).
- Sin JavaScript: la palabra que cambia se hace con animacion CSS, no letra por letra.
- El precio sigue como `<precio por definir>` (el agente proponia "Preguntanos"), por la regla de marcadores.
- Los videos siguen sin fotogramas: los videos estan fuera de git.
- Los tiquetes de perfil salen del catalogo del POS: el agente decia que la ferreteria no vende por peso y en
  el POS si.

## Que se comprobo

- En el navegador del app, a 375 px y a 1280 px, la rama y despues la copia en `propuestas/`: sin scroll hacia el lado en inicio ni en politica, la
  animacion de la portada corre y termina en "negocio", las notas al margen salen en escritorio, el indice de
  modulos se ve abierto en escritorio, los habladores se deslizan en celular.
- 40 tiquetes de perfil generados, 14 enlaces `wa.me/<numero>`.

## Que queda

- Revisarla con el equipo y seguir con la propuesta 2 en `propuestas/2-.../`.
- Si se elige esta: pasar sus archivos a la raiz (sin el aviso ni el `noindex`), borrar `propuestas/` y decidir
  si se aloja una letra propia.
