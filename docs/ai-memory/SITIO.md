# El sitio web

Que es, que tiene y como esta armado. Comprobado contra los archivos y en el navegador el 2026-12-22.

## Para que sirve

Que un dueno de negocio entienda en pocos minutos que hace HGprok, si sirve para su negocio, cuanto cuesta y como
escribirnos por WhatsApp. No vende en linea, no tiene formularios que envien datos ni descargas.

## Paginas

| Pagina | Archivo | Que tiene |
|---|---|---|
| Inicio | `index.html` | Todo el contenido comercial, con menu de anclas |
| Manual de usuario | `manual.html` | Primer dia, atajos y 58 modulos en diez capitulos, con buscador |
| Colabora | `colabora.html` | Tres maneras: probarlo, llevarlo a tu municipio y construirlo |
| Terminos de uso | `terminos.html` | Sitio, precios, licencia (resumen del contrato del instalador), vencimiento, vitalicio y ley |
| Politica de privacidad | `politica-de-datos.html` | Texto basado en el borrador del Panel del 2026-12-15, pasado a "tu" |
| No encontrada | `404.html` | La muestra GitHub Pages en cualquier direccion que no existe |

## Secciones de la pagina de inicio

| Ancla | Seccion | Que hace | De donde sale |
|---|---|---|---|
| `#local` | El mostrador | Juego: seis negocios, tres clientes cada uno. Escanear, cobrar, dar vueltas, vender sin internet y cerrar caja | Perfiles de `CatalogoPerfilesNegocio` |
| `#negocios` | 40 negocios | Estanteria ilustrada; cada uno abre lo que HGprok le enciende | `CatalogoPerfilesNegocio` |
| `#dentro` | Modulos | Diez grupos en un monitor | `ACTUAL.md` y `Modulos.md` del POS |
| `#razones` | Razones | Bitacora que delata cambios y asistente, para tocar | `PROYECTO.md` y `ACTUAL.md` del POS |
| `#precios` | Precios | Cinco barras (1, 3, 6, 9 y 12 meses) que son el selector; vitalicio; lo que se agrega aparte | Maikol, 2026-12-22, sin aprobar; ver [[DECISIONES#Un solo programa y cinco plazos en Precios]] |
| `#videos` | Videos | Cuatro carteles con duracion real; enlaces `VIDEO_1` a `VIDEO_4` | Bitacora de videos del POS (2026-12-19) |
| `#nosotros` | Nosotros | Cinco carnes y un letrero de carretera con los municipios con soporte | Maikol, 2026-12-22 |
| `#preguntas` | Preguntas | Diez preguntas con `<details>`; la del computador lleva la tabla de requisitos (`#requisitos`) | Varias; ver [[FUENTES]] |
| `#contacto` | Contacto | Boton de WhatsApp con el negocio elegido | - |

El pie es el mismo en las cinco paginas: copyright, enlaces, redes, aviso contra la suplantacion y enlace a la SIC. Si
se cambia, se cambia en las cinco.

## Archivos

| Archivo | Que es |
|---|---|
| `css/sitio.css` | Todos los estilos; el color de cada negocio vive en `--c` |
| `js/atiende.js` | El mostrador y todo lo que se toca en la pagina de inicio |
| `js/personas.js` | Los tres personajes: Dona Marta, Don Jairo y Yuli (inventados, son dibujos) |
| `js/manual.js` | Buscador del manual |
| `img/dibujos.svg` | Unos 67 dibujos como simbolos |
| `fuentes/` | Bricolage Grotesque (SIL OFL) y su licencia |
| `herramientas/generar-manual.py` | Rehace los modulos de `manual.html` desde `ManualDeModulos.cs` del POS y los pasa de "usted" a "tu" |
| `herramientas/generar-perfiles.py` | Lee el catalogo de negocios del POS. Sus formatos de salida son los de las propuestas viejas; sirve de base si cambia el catalogo |
| `_headers` | CSP y cabeceras para Cloudflare Pages; GitHub Pages lo ignora |
| `.nojekyll`, `robots.txt` | Servir tal cual y dejar indexar |

## Marcadores

| Marcador | Donde | Pendiente |
|---|---|---|
| `<numero>` en `https://wa.me/<numero>` | `index.html`, `manual.html`, `colabora.html` y la constante `NUMERO` de `js/atiende.js` | WEB-03 |
| `<precios en revision por el equipo>`, `<IVA incluido o no>`, `<precio por definir>`, `<costo al mes>` | Precios; el IVA tambien en `terminos.html` | WEB-04 |
| `VIDEO_1` a `VIDEO_4` | Videos | WEB-06 |
| `<token>` | Comentario en el `<head>` | WEB-09 |
| `<NIT>`, `<direccion>`, correo, plazos y fechas | Politica y terminos | WEB-07 |
| Alcance del vitalicio y devoluciones | `terminos.html` | WEB-07 |
| `<enlaces de las redes por confirmar>` | Pie de las cinco paginas; los iconos estan sin `href` | WEB-15 |
| `<condiciones de cada colaboracion...>` | `colabora.html` | WEB-16 |

Como cambiarlos: [[Guias/GUIA-PUBLICAR]].

## Las propuestas anteriores

Hubo una primera version y cuatro propuestas ("Tablero y Tiquete", "Tu tiquete", "Abre la persiana" y "La Tirilla"). Se
quitaron el 2026-12-22 al elegir la quinta, "Atiende". Siguen completas en el historial, en el commit `d659aaf`, y
descritas en [[Bitacora/INDICE|sus bitacoras]].

## Reglas de contenido

Ver [[DECISIONES#Nada que no exista hoy]]. En corto: nada que el POS no haga hoy, la DIAN "lista para conectar con tu
proveedor", sin Bre-B, sin descargas, sin datos reales, trato de "tu" y mensajes cortos como en el POS.
