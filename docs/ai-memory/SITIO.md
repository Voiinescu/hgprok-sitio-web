# El sitio web

Que es, que tiene y como esta armado. Comprobado contra los archivos y en el navegador el 2026-12-20.

## Para que sirve

Que un dueno de negocio entienda en pocos minutos que hace HGprok, si sirve para su negocio, que edicion le
conviene y como escribirnos por WhatsApp. Es el primer paso del mercadeo, junto con los cuatro videos para
redes (MKT-01 del POS). No vende en linea, no tiene formularios ni descargas.

## Paginas

| Pagina | Archivo | Que tiene |
|---|---|---|
| Inicio | `index.html` | Todo el contenido comercial, en una sola pagina con menu de anclas |
| Politica de datos | `politica-de-datos.html` | Texto basado en el borrador del Panel del 2026-12-15, pasado a "tu" |
| No encontrada | `404.html` | La muestra GitHub Pages en cualquier direccion que no existe |

## Secciones de la pagina de inicio

| Ancla | Seccion | Que dice | De donde sale |
|---|---|---|---|
| `#inicio` | Portada | "Un POS para cada negocio", bajada, WhatsApp y cuatro datos (40 tipos, 7 familias, sin internet, una o varias cajas) | `PROYECTO.md` del POS |
| `#negocios` | 40 negocios | Siete tarjetas, una por familia, con el conteo | `CatalogoPerfilesNegocio` |
| `#diferencias` | Por que HGprok | Ocho tarjetas; el asistente marcado "Pro y Plus" | `PROYECTO.md`, `ACTUAL.md` y bitacora de videos del POS |
| `#modulos` | Modulos | Diez grupos, los mismos del video 3 | `ACTUAL.md` y `Modulos.md` del POS |
| `#ediciones` | Ediciones | Basica, Pro (destacada) y Plus, con `<precio por definir>` | Regla LIC-11 en `DECISIONES.md` del POS |
| `#videos` | Videos | Cuatro tarjetas verticales con duracion real; enlaces `VIDEO_1` a `VIDEO_4` | Bitacora de videos del POS (2026-12-19) |
| `#preguntas` | Preguntas frecuentes | Nueve preguntas con `<details>` | Varias; ver [[FUENTES]] |
| `#contacto` | Contacto | Boton de WhatsApp | - |

Todo el detalle de cada dato y su fuente: [[FUENTES]].

## Archivos

| Archivo | Que es |
|---|---|
| `index.html`, `politica-de-datos.html`, `404.html` | Las paginas |
| `css/sitio.css` | Todos los estilos, unas 500 lineas, con los colores como variables en `:root` |
| `img/emblema-hg.png` | Emblema de HG (256 x 256), copiado de `Temas/Imagenes/emblema.png` del POS; tambien es el icono de la pestana |
| `_headers` | CSP y cabeceras para Cloudflare Pages; GitHub Pages lo ignora |
| `.nojekyll` | GitHub Pages sirve los archivos tal cual, sin Jekyll |
| `robots.txt` | Deja indexar todo |
| `README.md` | Presentacion del repositorio en GitHub |
| `CLAUDE.md` | Reglas para los asistentes de IA |
| `docs/ai-memory/` | Esta boveda |

## Diseno

- **Sobrio y rapido.** Encabezado y portada en carbon (`#16181c`), cuerpo claro (`#f6f7f9`) y acento azul
  `#3a6ea5`, el mismo del POS (`ColorAcento`). WhatsApp en verde oscuro `#1e7a4c` para que el texto blanco
  tenga buen contraste.
- **Letra del sistema** (Segoe UI en Windows, la del POS), sin descargar fuentes.
- **Celular primero.** Margen de 16 px a los lados; el menu se desliza de lado en pantallas chicas y se
  acomoda en una linea desde 960 px; los videos van de dos en dos en el celular y de cuatro en escritorio.
- **Encabezado fijo.** Las secciones tienen `scroll-margin-top` para que el titulo no quede debajo.
- **Accesible.** Enlace "Saltar al contenido", foco visible, botones de al menos 44 px de alto, iconos con
  `aria-hidden` y los marcadores con fondo amarillo para que se noten.
- Sin modo oscuro (pendiente si se quiere).

## Marcadores

Lo que falta se escribe como marcador visible, nunca como un dato inventado:

| Marcador | Donde | Pendiente |
|---|---|---|
| `<numero>` en `https://wa.me/<numero>` | 7 enlaces en `index.html` | WEB-03 |
| `<precio por definir>` | 3 ediciones | WEB-04 |
| `VIDEO_1` a `VIDEO_4` | Seccion de videos | WEB-06 |
| `<token>` | Comentario en el `<head>` de inicio y politica | WEB-09 |
| `<NIT>`, `<direccion>`, `<correo de contacto para datos>`, `<plazo>`, `<fecha de aprobacion>`, `<forma de aceptacion...>`, `<datos que agreguen el Gestor...>` | Politica | WEB-07 |

Como cambiarlos: [[Guias/GUIA-PUBLICAR]].

## Reglas de contenido

Ver [[DECISIONES#Nada que no exista hoy]]. En corto: nada que el POS no haga hoy, la DIAN "lista para
conectar con tu proveedor", sin Bre-B, sin descargas, sin datos reales, trato de "tu" y mensajes cortos como
en el POS.
