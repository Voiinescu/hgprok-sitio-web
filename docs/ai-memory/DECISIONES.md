# Decisiones

Cada decision con su fecha y su porque. Lo que no esta aqui sigue siendo propuesta.

## Como leer los estados

| Estado | Que quiere decir |
|---|---|
| regla del equipo | Viene de una regla general de HGprok, no solo del sitio. |
| decision | Firme. Cambiarla pide una entrada nueva con fecha y porque. |
| propuesta | Todavia no esta acordada. |
| reemplazada | Ya no vale; una entrada mas nueva dice por que. |

## Indice

| Fecha | Decision | Estado |
|---|---|---|
| 2026-12-20 | [[#Costo cero y subdominio gratis primero]] | regla del equipo |
| 2026-12-20 | [[#El sitio nunca va en el servidor del Panel]] | regla del equipo |
| 2026-12-20 | [[#Nada que no exista hoy]] | regla del equipo |
| 2026-12-20 | [[#HTML y CSS planos, sin JavaScript]] | reemplazada |
| 2026-12-20 | [[#Sin cookies y analitica solo con Cloudflare Web Analytics]] | decision |
| 2026-12-20 | [[#Videos con enlaces, no incrustados]] | decision |
| 2026-12-20 | [[#Trato de tu y tildes en el sitio]] | decision |
| 2026-12-20 | [[#Los datos salen de las bovedas y el codigo del POS]] | decision |
| 2026-12-20 | [[#GitHub Pages en un repositorio publico]] | decision |
| 2026-12-20 | [[#Rutas de la 404 con la carpeta del repositorio]] | decision |
| 2026-12-20 | [[#Cuatro propuestas de rediseno en la carpeta propuestas]] | reemplazada |
| 2026-12-20 | [[#Letras del sistema para el tablero y el tiquete]] | propuesta |
| 2026-12-20 | [[#Perfiles de los 40 negocios generados del catalogo del POS]] | decision |
| 2026-12-20 | [[#JavaScript propio en la propuesta 2]] | propuesta |
| 2026-12-20 | [[#Correo privado de GitHub en los commits]] | decision |
| 2026-12-20 | [[#La boveda va en docs/ai-memory]] | decision |
| 2026-12-22 | [[#Atiende es el sitio definitivo]] | decision |
| 2026-12-22 | [[#Un solo programa y cinco plazos en Precios]] | propuesta |
| 2026-12-22 | [[#Municipios con soporte sin decir de quien es cada uno]] | decision |

## Costo cero y subdominio gratis primero

**2026-12-20 (regla del equipo).** HGprok no tiene presupuesto; el unico gasto aprobado es el servidor del
Panel. Un dominio propio es un gasto que decide el equipo (WEB-08). Por eso el sitio arranca en un subdominio
gratis con HTTPS (`voiinescu.github.io`).

## El sitio nunca va en el servidor del Panel

**2026-12-20 (regla del equipo).** El servidor del Panel solo se ve por la red privada del equipo y no debe
exponer nada a internet. El sitio vive en un hosting estatico aparte.

## Nada que no exista hoy

**2026-12-20 (regla del equipo).** El sitio no promete lo que el POS no hace:

- La DIAN **no** esta conectada: el POS arma la factura electronica y queda "lista para conectar con tu
  proveedor". La conexion depende de elegir el proveedor tecnologico.
- Bre-B no se menciona: su plantilla no esta verificada (los videos tampoco lo muestran).
- No hay instalador para descargar: la instalacion y la licencia se hacen con el equipo, por WhatsApp.
- Ningun dato personal, IP, correo ni telefono real.

## HTML y CSS planos, sin JavaScript

**2026-12-20 (decision).** Se considero Astro y se descarto: el sitio son dos paginas y no necesita
componentes ni compilacion. Sin JavaScript y sin fuentes externas el sitio pesa unos 60 KB, carga rapido con
datos moviles, cualquiera lo edita con un editor de texto y no hay dependencias que actualizar. Las preguntas
frecuentes usan `<details>`, que no necesita JavaScript. Sin estilos ni scripts en linea, para que funcione
una CSP estricta (ver `_headers`).

## Sin cookies y analitica solo con Cloudflare Web Analytics

**2026-12-20 (decision).** Cloudflare Web Analytics cuenta visitas sin cookies y sin seguir a la persona entre
sitios, asi que no hace falta aviso de cookies. Queda como comentario en el `<head>` hasta tener la cuenta
(WEB-09). No se usa Google Analytics ni pixeles de redes.

## Videos con enlaces, no incrustados

**2026-12-20 (decision).** Los videos van como tarjetas con enlace a YouTube, no como `<iframe>`. Un video
incrustado carga cookies y scripts de terceros apenas abre la pagina, y rompe la regla de arriba.

## Trato de tu y tildes en el sitio

**2026-12-20 (decision).** El sitio trata al cliente de "tu", como los videos para redes (decision de Hander
del 2026-12-19). La app del POS sigue en "usted". El sitio lleva tildes; esta boveda no, igual que las otras.

## Los datos salen de las bovedas y el codigo del POS

**2026-12-20 (decision).** Los 40 nombres de negocio se copian tal cual de `CatalogoPerfilesNegocio`, las
ediciones de la regla LIC-11 y los modulos de lo que la boveda del POS marca como hecho. Cada fuente esta en
[[FUENTES]]. Si el POS cambia, se cambia el sitio, no al reves.

## GitHub Pages en un repositorio publico

**2026-12-20 (decision, Maikol).** Repositorio `Voiinescu/hgprok-sitio-web`, publico, con GitHub Pages desde
`main` y la raiz. Es gratis, el equipo ya usa GitHub y no pide otra cuenta. Cloudflare Pages queda como
alternativa: el archivo `_headers` solo aplica alli (GitHub Pages no deja poner cabeceras propias).

Consecuencia: todo el repositorio es publico, incluida esta boveda, y GitHub Pages la sirve como archivos
sueltos. Por eso aqui no va nada privado.

## Rutas de la 404 con la carpeta del repositorio

**2026-12-20 (decision).** En GitHub Pages el sitio vive en `/hgprok-sitio-web/`, y la 404 se muestra en
cualquier direccion, asi que sus rutas llevan esa carpeta (`/hgprok-sitio-web/css/sitio.css`). Las demas
paginas usan rutas relativas y no dependen de la carpeta. **Si se pasa a un dominio propio, la 404 vuelve a
`/css/...` y `/img/...`** (ver [[Guias/GUIA-PUBLICAR#Dominio propio]]).

## Correo privado de GitHub en los commits

**2026-12-20 (decision).** Antes de subir el primer commit se cambio el autor al correo privado de GitHub
(`...@users.noreply.github.com`). En un repositorio publico el correo de cada commit lo ve cualquiera.
Quien se sume debe hacer lo mismo ([[EQUIPO]]).

## La boveda va en docs/ai-memory

**2026-12-20 (decision).** Igual que el POS y el Panel: `docs/ai-memory/` con indice, estado, pendientes,
decisiones, guias y bitacora, y un `CLAUDE.md` en la raiz para los asistentes de IA.

## Cuatro propuestas de rediseno en la carpeta propuestas

**2026-12-20 (decision, Maikol).** Cuatro agentes de diseno propusieron, cada uno por su lado, un rediseno del
sitio: "Tablero y Tiquete" (identidad), "Tu tiquete" (interaccion), "Abre la persiana" (comerciante colombiano)
y "La Tirilla" (experimental). Se implementan una por una para compararlas en el navegador antes de elegir.
Cada una va completa en su carpeta, `propuestas/1-tablero-tiquete/`, `propuestas/2-.../`, con un indice en
`propuestas/index.html` (https://voiinescu.github.io/hgprok-sitio-web/propuestas/). Asi el equipo las ve con un enlace, tambien en el
celular, y la pagina principal no cambia hasta elegir. Se sigue con una sola rama, `main` ([[EQUIPO]]). Cada
copia lleva un aviso amarillo arriba y `<meta name="robots" content="noindex">` para que no salga en buscadores
(el `robots.txt` no sirve aqui porque GitHub Pages lo pondria dentro de `/hgprok-sitio-web/`, no en la raiz del
dominio). Las propuestas son publicas para quien tenga el enlace; no llevan nada privado. Al elegir, la ganadora
pasa a la raiz sin el aviso ni el `noindex` y se borra `propuestas/`. Antes se habia pensado una rama por
propuesta, pero GitHub Pages publica una sola rama y el equipo no las podria ver.

## Letras del sistema para el tablero y el tiquete

**2026-12-20 (propuesta, con la propuesta 1).** El agente pedia Archivo e IBM Plex Mono alojadas en el sitio.
Para eso habia que descargar los archivos de fuentes, y la regla es no cargar nada de otros sitios. Se usan
letras que ya trae cada equipo: Bahnschrift (Windows) o Roboto Condensed (Android) para el tablero, y Cascadia
Mono, Consolas o Roboto Mono para el tiquete. Pesa cero. Si se elige esta propuesta y se quiere una letra
igual en todos los equipos, alojar Archivo (licencia OFL) en `fonts/` es la siguiente opcion; descargarla lo
decide el equipo.

## Perfiles de los 40 negocios generados del catalogo del POS

**2026-12-20 (decision).** Lo que muestra cada tiquete de negocio (unidad de venta y modulos propios) sale tal
cual de las listas de `Definir(...)` en `CatalogoPerfilesNegocio.cs` del POS, con `herramientas/generar-perfiles.py`.
No se escribe a mano: en la propuesta del agente, por ejemplo, la ferreteria salia sin venta por peso y en el
POS si la tiene. Si el POS cambia un perfil, se vuelve a correr el script. Ver [[FUENTES]].

## JavaScript propio en la propuesta 2

**2026-12-20 (propuesta, con la propuesta 2).** "Tu tiquete" es una propuesta de interaccion: sin JavaScript
no hay tiquete que se imprima ni pruebas que tocar. Lleva un solo archivo propio, `js/caja.js` (unos 15 KB, sin
librerias, sin cookies, sin enviar nada a ningun lado). La CSP de `_headers` ya lo permite (`script-src 'self'`).
La pagina se lee completa sin el: cada negocio es un enlace de WhatsApp y cada prueba muestra su estado final.
La propuesta 3 tambien lleva uno, mucho mas chico (`js/persiana.js`, menos de 2 KB): solo pone el negocio
abierto en los botones de WhatsApp; sin el la pagina queda igual. La propuesta 4 lleva `js/tirilla.js`
(unos 9 KB): perfil, demostracion de la bitacora con SHA-256 del navegador, teclado y reloj; sin el todo se lee.
El buscador es un campo que filtra la lista en la pagina; no es un formulario y no manda datos. Si el equipo
elige esta propuesta, hay que cambiar [[#HTML y CSS planos, sin JavaScript]] para el sitio principal.

## Letra alojada en la propuesta 5

**2026-12-22 (propuesta, con la propuesta 5).** "Atiende" usa Bricolage Grotesque en toda la pagina, con licencia SIL
OFL, alojada en `propuestas/5-atiende/fuentes/` con su licencia; unos 41 KB. No se carga nada de otros sitios y no
cuesta. Anybody se descarto el mismo dia porque a Maikol le parecio brutalista. Lo aprueba el equipo si se elige.

## Nombres del equipo en "Quienes somos"

**2026-12-22 (propuesta, con la propuesta 5).** La seccion muestra solo el nombre de pila de los cinco y lo que hace
cada uno, que ya estaba en este repositorio publico. Apellidos, fotos, universidad o redes son datos personales: entran
solo si cada quien dice que si. No se dibujaron caras del equipo para no inventarlas. Lo aprueba el equipo.

## Atiende es el sitio definitivo

**2026-12-22 (decision, Maikol).** La propuesta 5 paso a la raiz y se borraron la primera version y las propuestas 1 a 4;
quedan en el historial (commit `d659aaf`). Con esto quedan reemplazadas "HTML y CSS planos, sin JavaScript" y "Cuatro
propuestas de rediseno": el sitio lleva JavaScript propio, sin librerias, y una letra alojada aqui. Siguen firmes la CSP
estricta, cero cookies y que los textos se lean sin JavaScript.

## Un solo programa y cinco plazos en Precios

**2026-12-22 (propuesta, por aprobar en el equipo).** Maikol dio los precios por plazo para que el equipo decida: 150.000
al mes, 427.500 por 3, 792.000 por 6, 1.120.500 por 9, 1.350.000 por 12 y 3.500.000 vitalicio. Mostrar tres ediciones por
cinco plazos daba quince precios y a Maikol le preocupa que sea enredado. Por eso la pagina no muestra Basica, Pro y Plus:
hay un programa, se elige el plazo y lo demas se agrega aparte (nube, IA, soporte extendido, varias cajas y facturacion
electronica). El POS conserva sus ediciones (LIC-11) y no se toco. Falta que el equipo diga:

- si los plazos bajan a tres (mensual, anual y vitalicio), que es lo que se recomienda;
- si la nube y la IA se cobran aparte en todos los planes o solo en el vitalicio;
- que guarda "Nube y respaldos hasta 5 GB": hoy el POS copia a la nube del propio cliente, no a una de HG;
- si llevan IVA, cuantos cupos tiene el vitalicio y que significa "mientras este operativo".

## Municipios con soporte sin decir de quien es cada uno

**2026-12-22 (decision).** El letrero nombra Tunja, Raquira, Paz de Ariporo (Casanare) y Tame (Arauca). No se dice quien
del equipo es de cada lugar: es un dato personal y el repositorio es publico.
