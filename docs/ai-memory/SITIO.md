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
| Propuestas de diseno | `propuestas/index.html` y una carpeta por propuesta | Vista previa del rediseno para el equipo, con `noindex`; ver [[#Propuestas de rediseno]] |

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
| `propuestas/` | Las propuestas de rediseno, cada una con sus propias paginas, CSS e imagen; `propuestas.css` es solo del indice |
| `herramientas/generar-perfiles.py` | Arma el bloque de los 40 negocios desde `CatalogoPerfilesNegocio.cs` del POS: `tablero` para la propuesta 1, `indice` para la 2, `cuadra` para la 3, `tirilla` para la 4 (ver [[FUENTES]]) |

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
| `<numero>` en `https://wa.me/<numero>` | 7 enlaces en `index.html`; 14 en `propuestas/1-tablero-tiquete/index.html`; 48 en `propuestas/2-tu-tiquete/index.html` y la constante `NUMERO` de su `js/caja.js`; 48 en `propuestas/3-abre-la-persiana/index.html` y la constante `NUMERO` de su `js/persiana.js`; 48 en `propuestas/4-la-tirilla/index.html` y la constante `NUMERO` de su `js/tirilla.js` | WEB-03 |
| `<precio por definir>` | 3 ediciones | WEB-04 |
| `VIDEO_1` a `VIDEO_4` | Seccion de videos | WEB-06 |
| `<token>` | Comentario en el `<head>` de inicio y politica | WEB-09 |
| `<NIT>`, `<direccion>`, `<correo de contacto para datos>`, `<plazo>`, `<fecha de aprobacion>`, `<forma de aceptacion...>`, `<datos que agreguen el Gestor...>` | Politica | WEB-07 |

Como cambiarlos: [[Guias/GUIA-PUBLICAR]].

## Propuestas de rediseno

Desde el 2026-12-20 (WEB-13). Indice: https://voiinescu.github.io/hgprok-sitio-web/propuestas/. Cada propuesta
es una copia completa del sitio en su carpeta, con un aviso amarillo arriba ("Propuesta de diseno N de 4") y
`noindex`. La pagina principal no cambia hasta elegir. Ver
[[DECISIONES#Cuatro propuestas de rediseno en la carpeta propuestas]].

| N | Propuesta | Carpeta | Estado |
|---|---|---|---|
| 1 | Tablero y Tiquete | `propuestas/1-tablero-tiquete/` | Publicada 2026-12-20 |
| 2 | Tu tiquete | `propuestas/2-tu-tiquete/` | Publicada 2026-12-20 |
| 3 | Abre la persiana | `propuestas/3-abre-la-persiana/` | Publicada 2026-12-20 |
| 4 | La Tirilla | `propuestas/4-la-tirilla/` | Publicada 2026-12-20 |

### Propuesta 1: Tablero y Tiquete

El emblema HG es letra blanca sobre negro, como el tablero de pano con letras plasticas de las panaderias. Dos
materiales:

- **Tablero** = la voz. Pano carbon `#16181c` con surcos horizontales hechos con CSS, letras blancas
  condensadas en mayuscula. Portada, negocios, videos y contacto.
- **Tiquete** = la prueba. Papel `#f4f1ea` con borde dentado, letra monoespaciada, renglones con guiones.
  Diferencias, perfiles de negocio y la portada.
- **Corte diagonal** entre tablero y papel, con el quiebre del trazo que corta la G del emblema.
- **Colores:** azul `#3a6ea5` (el del POS) para marcas y numeros; amarillo tiza `#f2c230` solo sobre carbon
  (subrayado de la portada, cuentas, aviso de propuesta); rojo sello `#b5301f` solo en sellos; WhatsApp `#1e7a4c`.
- **Letras del sistema, sin descargar fuentes:** tablero con Bahnschrift (Windows) o Roboto Condensed
  (Android); tiquete con Cascadia Mono, Consolas o Roboto Mono; texto con Segoe UI o Roboto. Ver
  [[DECISIONES#Letras del sistema para el tablero y el tiquete]].
- **Movimiento sin JavaScript.** La palabra de la portada y su tiquete cambian con animacion CSS cada 2,8 s,
  dos vueltas, y quedan en "negocio"; se pausan con el puntero o el foco. Los renglones del tiquete se
  "imprimen" al entrar en pantalla y el sello cae, solo donde el navegador soporta `animation-timeline`. Con
  `prefers-reduced-motion` todo queda quieto.
- **Celular primero.** Margen de 16 px; barra fija de WhatsApp abajo hasta 960 px; fichas de familias y
  habladores se deslizan de lado; videos de dos en dos y de cuatro en escritorio. En escritorio el tiquete de
  la portada cuelga girado y el de diferencias lleva notas al margen.

| Ancla | Seccion | Que dice | De donde sale |
|---|---|---|---|
| `#inicio` | Portada (tablero) | "Un POS para cada ___": la palabra cambia entre panaderia, ferreteria, drogueria, barberia, fruver, hotel y parqueadero, y un tiquete al lado muestra lo que ese negocio enciende (3 si y 2 no). Al final queda "negocio" | Perfiles de `CatalogoPerfilesNegocio`; `PROYECTO.md` del POS |
| `#negocios` | El tablero completo | Los 40 negocios numerados 01 a 40 por familia; cada uno abre su tiquete de perfil con la unidad de venta y sus modulos | `CatalogoPerfilesNegocio`, generado con `herramientas/generar-perfiles.py` |
| `#diferencias` | Por que HGprok (tiquete) | Un tiquete largo con ocho renglones, un ejemplo de venta anulada con sello y notas al margen en escritorio | `PROYECTO.md`, `ACTUAL.md` y bitacora de videos del POS |
| `#modulos` | Modulos | Indice de diez capitulos; en escritorio se ven todos abiertos | `ACTUAL.md` y `Modulos.md` del POS |
| `#ediciones` | Ediciones | Tres habladores de gondola colgados de un riel, con `<precio por definir>` | Regla LIC-11 en `DECISIONES.md` del POS |
| `#videos` | Videos (tablero) | Cuatro pantallas verticales con duracion real; enlaces `VIDEO_1` a `VIDEO_4` | Bitacora de videos del POS (2026-12-19) |
| `#preguntas` | Lo que nos preguntan en el mostrador | Nueve preguntas con `<details>`; la de las claves va con borde de sello | Varias; ver [[FUENTES]] |
| `#contacto` | Que negocio tienes (tablero) | Siete letreros, uno por familia, que abren WhatsApp con el mensaje ya escrito | - |

### Propuesta 2: Tu tiquete

La pagina es una caja abierta que imprime el tiquete del negocio del visitante mientras la recorre. Tres
tiempos: elegir, probar y cerrar caja. Es la unica propuesta con JavaScript: un archivo propio,
`js/caja.js`, sin librerias; ver [[DECISIONES#JavaScript propio en la propuesta 2]].

- **Portada = los 40 negocios.** "Que negocio tienes?", un buscador que filtra mientras escribes (sin tildes),
  fichas por familia y los 40 como indice denso. Cada negocio es un enlace de WhatsApp con su nombre; con
  JavaScript, tocarlo imprime su tiquete: unidad de venta, modulos propios e impuestos, todo del catalogo.
- **El tiquete** vive en la columna derecha en escritorio (impresora carbon con ranura) y en un cajon de 56 px
  abajo en el celular ("Tu tiquete · N lineas"), que se abre solo la primera vez. Sin JavaScript se ve un tiquete
  de ejemplo (ferreteria) en escritorio y nada en el celular.
- **Cuatro pruebas** que agregan una linea al tiquete: sin internet (interruptor; la barra de arriba pasa a "Sin
  conexion"), arqueo en tres toques (descuadre en ambar, autorizacion, intento de cambiar el registro 14 que la
  bitacora delata en rojo), asistente (dos preguntas con respuesta escrita, datos de ejemplo) y pie de factura
  con QR (decorativo, no codifica nada). Sin JavaScript cada prueba muestra su estado final.
- **Modulos:** tablero carbon con los 50 modulos encendidos; al elegir negocio se apagan los que no usa y sale
  "Panaderia: 28 de 50 encendidos".
- **Ediciones:** una tabla Basica, Pro, Plus con un selector de tres posiciones; en el celular se ve una
  edicion a la vez. El boton cambia a "Pregunta por la Plus" y el tiquete anota la edicion.
- **Cierre de caja:** "Mandanos tu tiquete": el boton de WhatsApp lleva el negocio, la edicion y las pruebas
  hechas, por ejemplo "Hola, mi negocio es: Panaderia. Me interesa la edicion Plus. En la pagina probe: ...".
- **Colores:** carbon `#16181c` y `#23262d`, papel termico frio `#f3f5f7`, tinta `#2e3138`, azul `#3a6ea5` y
  azul claro `#7fa6d1` para lo encendido, ambar `#c98a1b` para descuadre, rojo `#b83a2b` solo en la bitacora,
  verde WhatsApp `#1e7a4c`. Letras del sistema: Bahnschrift o Segoe UI para titulos, mono para el tiquete.
- **Movimiento:** el tiquete se imprime en 0,6 s con `steps(6)`, cada linea nueva entra en 0,22 s, los modulos
  se apagan en 0,18 s por grupo, el QR se imprime por pasos y el tiquete "se suelta" 8 px al llegar al cierre.
  Con `prefers-reduced-motion` todo es instantaneo y sin escritura letra a letra.
- **Politica de datos:** el mismo texto publicado, en columna angosta y sin pruebas.

### Propuesta 3: Abre la persiana

El sitio se recorre como el comerciante abre su negocio: sube la persiana, busca su rotulo y HGprok enciende lo
que ese negocio usa. Los objetos son los del mostrador colombiano: persiana metalica, rotulo pintado, aviso en
cartulina y tiquete. Lo unico llamativo es la persiana y la cuadra; lo demas es sobrio.

- **Portada:** fachada con el rotulo "HGprok" y una persiana de laminas hecha con degradados CSS que sube una
  vez al cargar (0,7 s) y queda asomada arriba; nunca se ve cerrada. Al lado, un aviso "Abierto" con las cifras
  como horario (40 negocios, 7 familias, sin internet, 1 o varias cajas).
- **La cuadra (`#negocios`):** 7 cuadras con su nombre en placa azul y 40 rotulos carbon en letra de rotulo.
  Cada rotulo es un `<details name="negocio">`: abre la ficha "Esto se enciende para tu ..." con interruptores
  que se prenden en cascada (40 ms entre cada uno), la unidad de venta, sus modulos del catalogo y un boton de
  WhatsApp con el negocio escrito. En escritorio la ficha sale en un panel a la derecha, a la altura del rotulo.
  Generada con `generar-perfiles.py ... cuadra`.
- **Avisos de la vitrina:** las 8 diferencias como avisos de ancho variable. Tres en cartulina amarilla `#f2c12e`
  (sin internet, cuida tu plata con un mini arqueo de ejemplo, habla claro con "Producto guardado" y "Caja
  cerrada"), mas "Aqui si se fia, pero con orden" (fiado y cartera) y el asistente marcado Pro y Plus.
- **El mostrador (`#mostrador`):** los 10 grupos y 50 modulos como la barra del POS ("Caja abierta"), con
  `<details name="modulos">`: uno abierto a la vez; en escritorio el menu queda a la izquierda.
- **Tres tiquetes:** Basica, Pro (timbre Premium) y Plus como tiquetes con borde dentado y "Total
  `<precio por definir>`"; en escritorio a distinta altura.
- **Videos** como celulares 9:16 de lado; **preguntas** como burbujas de chat (cliente en blanco, HG en azul;
  la de las claves en cartulina); **cierre de caja** con la persiana a medio bajar.
- **JavaScript minimo** (`js/persiana.js`, menos de 2 KB): pone el negocio abierto en los botones de WhatsApp de
  la barra, del cierre y del celular, y cierra los otros rotulos donde el navegador no conoce `details name`.
  Sin el, todo funciona igual con el mensaje general.
- **Colores:** carbon `#16181c`, papel `#f7f8f5`, lamina `#aeb4bb` y `#8e959e`, azul `#3a6ea5` y `#7fa6d1`,
  cartulina `#f2c12e` solo de fondo con texto carbon, WhatsApp `#1e7a4c`. Letras del sistema (rotulos en Segoe UI
  o system-ui peso 900 con sombra azul; tiquetes en mono).
- **Celular:** barra fija de WhatsApp abajo hasta 960 px; menu y cuadras se deslizan de lado.

### Propuesta 4: La Tirilla

Un dia completo del negocio impreso en una sola tirilla de caja que sale de la ranura de una impresora. El scroll es
el reloj de la jornada: cada seccion es una transaccion con su hora. El azul de la marca es la tinta del supervisor:
sellos, huellas y notas al margen.

| Hora | Ancla | Seccion |
|---|---|---|
| 05:58 | `#inicio` | Apertura de caja: cabeza de tiquete, "UN POS / PARA CADA / NEGOCIO" impreso en tres lineas |
| 07:30 | `#negocios` | Catalogo de perfiles: 7 subtotales `<details>` con los 40 renglones numerados (`generar-perfiles.py ... tirilla`) |
| 14:12 | `#diferencias` | Se cae el internet: venta #0147 de ejemplo impresa sin conexion; el LED de la impresora se apaga |
| 16:40 | `#plata` | Cuida tu plata: descuento de ejemplo con sello azul "Autorizado · Administrador" |
| 18:05 | `#bitacora` | "Intenta alterar la tirilla": 4 registros con huella SHA-256 encadenada |
| 19:30 | `#ademas` | Las otras 5 diferencias como renglones, con QR de ejemplo |
| 20:10 | `#modulos` | Teclado de funcion F1 a F10 que imprime la lista de cada grupo |
| 22:40 | `#ediciones` | Informe Z: Basica, Pro (acumula) y Plus (dos tirillas, Caja 01 y Caja 02), con `<precio por definir>` |
| 22:50 | `#videos` | Pantalla del cliente: 4 pantallas verticales con enlace |
| 23:00 | `#preguntas` | Letra menuda: 9 notas al pie; la de las claves con recuadro "Importante" |
| 23:05 | `#contacto` | Fin de rollo con franja rosada, "Corta aqui" y el desprendible de WhatsApp |

- **Escritorio:** tres columnas: la hora fija a la izquierda (riel del reloj, `position: sticky`), la tirilla de
  36rem en el centro y las notas al margen en tinta azul a la derecha. El perfil del negocio se imprime al margen
  como un segundo tiquete grapado.
- **Celular:** la tirilla a todo lo ancho, la hora como renglon azul y las notas dentro del papel; el reloj de la
  barra de arriba cambia con la seccion; el perfil se imprime debajo del renglon tocado; barra de WhatsApp abajo.
- **Codigos de barras** Code 39 en SVG que codifican el nombre de la seccion (APERTURA, PERFILES, EVENTOS,
  TECLADO, INFORME Z, LETRA MENUDA, HGPROK). Quedan dibujados en el HTML; son decorativos (`aria-hidden`).
- **JavaScript** (`js/tirilla.js`, unos 9 KB, sin librerias): imprime el perfil, pone el negocio en los botones de
  WhatsApp, recalcula las huellas con `crypto.subtle` (las mismas que se calcularon al armar la pagina), maneja el
  teclado, el reloj y el LED. No guarda nada. Sin el: cada negocio abre WhatsApp, el teclado usa enlaces `#g-01`
  con `:target`, la bitacora muestra sus huellas y un texto explica que pasa si se altera.
- **Colores:** mostrador `#111316`, carbon `#1c1f24`, papel `#f3f0e7`, tinta `#1f1d1a` y `#625e55`, azul
  `#3a6ea5` y `#7fa6d1`, WhatsApp `#1e7a4c`, fin de rollo `#d9718f` (texto `#8e3553`), rojo `#b83a26` solo para
  "No cuadra". Letras del sistema: mono para titulos, horas y montos; sans para leer.
- **Movimiento:** el titulo se imprime al cargar con `steps(6)`; mini tiquetes, informes, demo y desprendible se
  imprimen al entrar en pantalla y el sello cae, donde hay `animation-timeline`. Con `prefers-reduced-motion`
  todo queda quieto.

## Reglas de contenido

Ver [[DECISIONES#Nada que no exista hoy]]. En corto: nada que el POS no haga hoy, la DIAN "lista para
conectar con tu proveedor", sin Bre-B, sin descargas, sin datos reales, trato de "tu" y mensajes cortos como
en el POS.
