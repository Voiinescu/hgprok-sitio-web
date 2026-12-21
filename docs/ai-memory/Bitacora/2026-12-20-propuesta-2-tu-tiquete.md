# 2026-12-20 Propuesta 2: Tu tiquete

Quien: Maikol (con Claude). Pendiente: WEB-13.

## Que se hizo

- `propuestas/2-tu-tiquete/` con su `index.html`, `politica-de-datos.html`, `css/sitio.css`, `js/caja.js` e
  imagen, y el enlace activo en `propuestas/index.html`. Detalle del diseno en [[SITIO#Propuesta 2: Tu tiquete]].
- La idea sale del informe del agente de interaccion: la pagina imprime el tiquete del negocio del visitante, cada
  prueba le agrega una linea y al final se manda por WhatsApp.
- `herramientas/generar-perfiles.py` tiene un segundo formato, `indice`, que arma los 40 negocios como enlaces de
  WhatsApp con su unidad, modulos, impuestos y claves del POS en atributos `data-*`. El formato `tablero` de la
  propuesta 1 sale igual que antes (comprobado).

## Diferencias con lo que propuso el agente

- Letras del sistema en vez de Archivo e IBM Plex Mono, igual que la propuesta 1.
- El contador de modulos dice "28 de 50" calculado con el catalogo, no el "31 de 58" del informe, que era un
  numero de ejemplo.
- El asistente solo responde las dos preguntas que ya estan en el sitio, con cifras marcadas "Datos de ejemplo".
- El QR es decorativo y no codifica nada.
- La barra de arriba no se encoge al bajar: solo gana sombra donde el navegador soporta `animation-timeline`.
  El estado "Caja abierta · Con conexion" cambia con la prueba de internet.
- Precios siguen como `<precio por definir>`.

## Que se comprobo

- Con un servidor local (`python -m http.server`): la vista previa del app no corre scripts en archivos locales.
- A 1280 px: buscador, fichas, imprimir el tiquete de drogueria, panaderia y peluqueria con sus datos del
  catalogo, las cuatro pruebas, selector de ediciones, tablero de modulos, resumen y mensaje de WhatsApp.
- A 375 px: cajon del tiquete, barra en una sola linea, tabla de una edicion a la vez, videos de lado.
- Sin JavaScript a 375 px: estados finales de las pruebas, tabla completa, sin scroll hacia el lado.
- Arreglado en el camino: el tiquete escribia en el primer negocio de la lista porque buscaba `[data-modulos]`
  en toda la pagina; los textos ocultos de la tabla daban 5 px de scroll hacia el lado.

## Que queda

- Revisar con quien conoce el POS el mapeo de modulos por negocio ([[FUENTES]]).
- Si se elige esta: cambiar la decision de "sin JavaScript" ([[DECISIONES#JavaScript propio en la propuesta 2]]).
- Seguir con la propuesta 3, "Abre la persiana".
