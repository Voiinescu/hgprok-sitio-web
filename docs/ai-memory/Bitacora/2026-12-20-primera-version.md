# 2026-12-20 Primera version del sitio

Quien: Maikol (con Claude). Pendiente: WEB-01.

## Que se hizo

- Sitio estatico en HTML y CSS planos, sin JavaScript ni recursos externos: `index.html`,
  `politica-de-datos.html`, `404.html`, `css/sitio.css`, `_headers`, `robots.txt` y `.nojekyll`.
- Pagina de inicio con portada, 40 negocios por familia, ocho diferencias, diez grupos de modulos, tres
  ediciones con `<precio por definir>`, cuatro videos con enlaces de marcador, nueve preguntas frecuentes y
  contacto por `https://wa.me/<numero>`.
- Politica de datos a partir del borrador del Panel del 2026-12-15, pasada a "tu", con aviso de version
  preliminar y una seccion nueva sobre el sitio (sin cookies, analitica de Cloudflare, WhatsApp).
- Emblema de HG copiado del POS (solo lectura) y acento `#3a6ea5` del POS.
- Cloudflare Web Analytics como comentario en el `<head>`.
- Se leyeron, sin tocarlos, el POS (boveda y `CatalogoPerfilesNegocio.cs`) y el borrador de la politica en el
  Panel. Fuentes en [[FUENTES]].

## Que se comprobo

- En el navegador, abriendo el archivo local, a 375 px y en escritorio: sin scroll hacia el lado y todas las
  imagenes cargan.
- Se arreglaron dos cosas vistas en esa revision: los marcadores largos de la politica desbordaban el celular
  (tenian `white-space: nowrap`) y los cuatro videos uno debajo del otro ocupaban demasiado alto (ahora de dos
  en dos).
- Las anclas del menu dejan el titulo debajo del encabezado fijo (`scroll-margin-top`).

## Que queda

WEB-03 a WEB-09 en [[PENDIENTES]].
