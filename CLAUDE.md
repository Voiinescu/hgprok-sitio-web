# HGprok — Sitio web

Sitio público de HGprok, el POS de HG Technology para 40 tipos de negocio en Colombia. HTML, CSS y
JavaScript propio, publicado con GitHub Pages en `https://voiinescu.github.io/hgprok-sitio-web/` desde `main`. Responsable:
Maikol. Productos hermanos, cada uno en su repositorio: POS (Hander), Gestor de Licencias (Isa y Jhoel) y Panel
de Control (Maikol y Doncan).

## Al empezar una sesión

1. Leer `docs/ai-memory/INDICE.md` y, en su orden, `ACTUAL`, `SITIO`, `PENDIENTES` y `DECISIONES`.
2. Si la tarea toca un dato del POS, del Gestor o del Panel, leer `docs/ai-memory/FUENTES.md` y la fuente
   misma. Aquí no se inventa nada de otro producto.

## El repositorio es público

Todo lo que se escribe, incluida la bóveda, lo puede leer cualquiera y GitHub Pages lo sirve.

- Nada de datos personales, correos, teléfonos, IP, contraseñas, tokens ni detalles del servidor del Panel.
- Commits con el correo privado de GitHub (`...@users.noreply.github.com`).

## Lo que el sitio nunca hace

- Prometer algo que el POS no hace hoy. La DIAN **no** está conectada: "lista para conectar con tu proveedor".
  Bre-B no se menciona.
- Ofrecer un instalador para descargar.
- Usar cookies, formularios, videos incrustados o analítica distinta de Cloudflare Web Analytics.
- Cargar fuentes, librerías o scripts de otros sitios, o poner estilos y scripts en línea.
- Vivir en el servidor del Panel.

## Costo cero

El único gasto de HGprok es el servidor del Panel. Un dominio propio u otro gasto lo decide el equipo y va a
`DECISIONES.md` antes.

## Textos

- Trato de "tú", como en los videos para redes. Español de Colombia con tildes.
- Frases cortas y claras, en lenguaje de todos los días, como los mensajes del POS.
- Lo que falta va como marcador visible (`<precio por definir>`), nunca como un dato inventado.

## Antes de subir

1. Abrir `index.html` (y la página que se tocó) en el navegador, a ancho de celular y de escritorio: sin scroll
   hacia el lado y sin imágenes rotas.
2. `git add -A`, `git commit -m "..."`, `git push`. Lo que llega a `main` se publica solo.

## Actualizar la bóveda al terminar cada tanda

| Si se tocó... | Se anota en... |
|---|---|
| Lo que se hizo | Nota nueva `docs/ai-memory/Bitacora/AAAA-MM-DD-tema.md` y una línea en su `INDICE.md` |
| Una sección, un archivo o el diseño | `SITIO.md` |
| Un dato de otro proyecto | `FUENTES.md` |
| Una decisión | `DECISIONES.md` |
| Un pendiente | `PENDIENTES.md` |
| Lo publicado o lo que falta | `ACTUAL.md` |

Dentro de la bóveda se escribe sin tildes, igual que en el POS y el Panel. Fechas absolutas.
