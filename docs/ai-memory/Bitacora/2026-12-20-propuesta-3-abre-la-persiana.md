# 2026-12-20 Propuesta 3: Abre la persiana

Quien: Maikol (con Claude). Pendiente: WEB-13.

## Que se hizo

- `propuestas/3-abre-la-persiana/` con su `index.html`, `politica-de-datos.html`, `css/sitio.css`,
  `js/persiana.js` e imagen, y el enlace activo en `propuestas/index.html`. Detalle del diseno en
  [[SITIO#Propuesta 3: Abre la persiana]].
- La idea sale del informe del agente de UX del comerciante colombiano: la persiana sube, el visitante toca el
  rotulo de su negocio y ve encenderse lo que HGprok trae para el; el WhatsApp ya lleva el negocio escrito.
- `herramientas/generar-perfiles.py` tiene un tercer formato, `cuadra`, que arma los 40 negocios como `<details>`
  con interruptores y su boton de WhatsApp. El formato `indice` de la propuesta 2 sale igual que antes
  (comprobado con `cmp`).

## Diferencias con lo que propuso el agente

- Letras del sistema en vez de Archivo autoalojada, igual que las propuestas 1 y 2: el rotulo se logra con peso
  900, mayusculas y sombra solida azul.
- Sin capturas del POS ni posters de video: no hay imagenes aprobadas en el repositorio. Los videos son
  celulares dibujados con CSS y el mostrador es una lista, no una captura.
- La persiana sube una vez con animacion CSS; no se enlaza al scroll.
- La ficha de cada negocio sale del catalogo (unidad y modulos), no de un mapeo por familia.
- El mini arqueo y los mensajes del POS son de ejemplo y se dicen asi.
- Precios siguen como `<precio por definir>`.

## Que se comprobo

- Con el servidor local, a 375 px: persiana arriba al terminar la animacion, ferreteria con sus 12 interruptores
  y la barra de WhatsApp "Escribenos: mi negocio es ferreteria", avisos, mostrador, tiquetes, videos de lado,
  preguntas y cierre; sin scroll hacia el lado (375 = 375). Politica 375 = 375.
- A 1280 px: portada con el aviso "Abierto", cuadra en dos columnas con la ficha a la derecha (tambien el
  ultimo negocio, hotel, que se ancla abajo), mostrador con menu lateral, tiquetes a distinta altura; sin scroll
  hacia el lado (1265 = 1265) y sin imagenes rotas. Politica igual.
- Sin JavaScript no cambia el diseno: el CSS no depende de la clase `js`; solo los botones quedan con el mensaje
  general.
- Arreglado en el camino: el timbre "Premium" tapaba la cabecera del tiquete Pro.

## Que queda

- Seguir con la propuesta 4, "La Tirilla".
