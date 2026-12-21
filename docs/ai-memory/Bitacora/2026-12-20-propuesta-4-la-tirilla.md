# 2026-12-20 Propuesta 4: La Tirilla

Quien: Maikol (con Claude). Pendiente: WEB-13.

## Que se hizo

- `propuestas/4-la-tirilla/` con su `index.html`, `politica-de-datos.html`, `css/sitio.css`, `js/tirilla.js` e
  imagen, y el enlace activo en `propuestas/index.html`. Con esto las cuatro propuestas estan publicadas. Detalle
  del diseno en [[SITIO#Propuesta 4: La Tirilla]].
- La idea sale del informe del agente de direccion creativa experimental: el sitio es una tirilla de caja y el
  scroll es el reloj de un dia del negocio, de la apertura (05:58) al arqueo y el desprendible (23:05).
- `herramientas/generar-perfiles.py` tiene un cuarto formato, `tirilla`. Los formatos `indice` y `cuadra` salen
  igual que antes (comprobado con `cmp`).
- La bitacora del POS si esta encadenada con SHA-256 (`PROYECTO.md` y `Aplicacion/Auditoria.md` del POS); la
  demostracion lo muestra con 4 registros de ejemplo y lo dice. Ver [[FUENTES]].

## Diferencias con lo que propuso el agente

- Letras del sistema en vez de Martian Mono y Atkinson Hyperlegible alojadas, como las otras tres.
- Videos con enlace, no el reproductor de YouTube incrustado: el sitio no incrusta videos.
- Sin service worker ni prueba de "modo avion": puede servir versiones viejas y la prueba seria del sitio, no del
  POS.
- Sin huella del propio HTML al pie y sin guardar el negocio elegido en el almacenamiento local: no se guarda nada.
- "TOTAL: preguntanos" quedo como `<precio por definir>`, la regla del sitio.
- Las tres ediciones van una debajo de otra dentro de la misma tirilla, tambien en escritorio.

## Que se comprobo

- Con el servidor local, a 375 px: titulo impreso, ferreteria con su perfil debajo del renglon (11 modulos) y la
  barra de WhatsApp con el negocio, reloj de la barra cambiando de 05:58 a 23:05, demo de la bitacora ("Alterada
  desde el registro 02", 3 huellas que no cuadran, y vuelve a "Cuadra"), teclado F5, informes, pantallas, notas
  al pie y desprendible; sin scroll hacia el lado (375 = 375). Politica 375 = 375.
- Las huellas que calcula el navegador son las mismas que se calcularon en Python al armar la pagina.
- A 1280 px: riel de horas fijo, notas al margen, perfil de restaurante grapado al margen, sin scroll hacia el
  lado (1265 = 1265) y sin imagenes rotas. Politica igual.
- Sin JavaScript (quitando la clase `js`): 375 = 375, el teclado muestra F1, la bitacora explica la alteracion y
  no salen botones ni reloj.
- Arreglado en el camino: el sello en escala 1,9 al empezar su animacion daba 51 px de scroll hacia el lado
  (`overflow-x: clip` en la tirilla); el sello tapaba el descuento; con JavaScript el teclado seguia mostrando F1
  por una regla sin JavaScript mas especifica; la segunda tirilla de la Plus se pintaba encima del informe.

## Que queda

- Revisar las cuatro propuestas con el equipo y elegir una (WEB-13). La ganadora pasa a la raiz sin aviso ni
  `noindex` y se borra `propuestas/` ([[DECISIONES#Cuatro propuestas de rediseno en la carpeta propuestas]]).
