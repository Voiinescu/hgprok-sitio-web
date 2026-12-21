# Sitio web de HGprok

Sitio estático para dar a conocer el POS HGprok. HTML y CSS planos: sin JavaScript, sin backend, sin
fuentes ni librerías externas y sin cookies. Primera versión del 2026-12-20.

| Archivo | Qué es |
|---|---|
| `index.html` | Portada, los 40 negocios, diferencias, módulos, ediciones, videos, preguntas y contacto |
| `politica-de-datos.html` | Política de datos, basada en el borrador del 2026-12-15 del Panel |
| `404.html` | Página de error (la usan Cloudflare Pages y GitHub Pages solas) |
| `css/sitio.css` | Todos los estilos |
| `img/emblema-hg.png` | Emblema de HG, copiado del POS |
| `_headers` | Cabeceras de seguridad para Cloudflare Pages (GitHub Pages lo ignora) |

Para verlo en tu equipo basta con abrir `index.html` en el navegador. La página 404 solo se ve bien publicada
(ver GitHub Pages abajo).

## Cómo publicarlo gratis

El sitio nunca va en el servidor del Panel. Las dos opciones dan un subdominio gratis con HTTPS.

### Cloudflare Pages (recomendado)

1. Crear una cuenta gratis en Cloudflare (la decide y la crea el equipo).
2. Workers & Pages > Create > Pages > **Upload assets** y arrastrar la carpeta `Sitio-Web`
   (sin `.git` ni `README.md`). No hace falta comando de compilación.
3. Queda en `https://<nombre-del-proyecto>.pages.dev`.
4. Analítica: en el panel, Web Analytics > Add a site, y elegir el proyecto. No hace falta tocar el HTML.

Con Pages se aplican las cabeceras de `_headers` (CSP estricta: solo deja cargar el script de la analítica
de Cloudflare).

### GitHub Pages

1. Subir la carpeta a un repositorio (el equipo decide cuál; esta copia es solo local).
2. Settings > Pages > Deploy from a branch > `main` y carpeta `/ (root)`.
3. Queda en `https://<usuario>.github.io/<repositorio>/`.
4. Analítica: crear el sitio en Cloudflare Web Analytics y quitar el comentario del `<script>` en el
   `<head>` de las dos páginas, con el `<token>` que da Cloudflare.

Hoy está publicado en `https://voiinescu.github.io/hgprok-sitio-web/`. Por eso `404.html` usa rutas con
`/hgprok-sitio-web/` delante: GitHub Pages la sirve en cualquier profundidad y con rutas relativas no encontraría
sus estilos. Si el sitio pasa a Cloudflare Pages o a un dominio propio (en la raíz), quitar `/hgprok-sitio-web`
de las tres rutas de ese archivo.

### Con dominio propio

Si el equipo compra un dominio, se conecta en Cloudflare Pages (Custom domains) o en GitHub Pages
(Settings > Pages > Custom domain). Después conviene agregar `og:url`, `og:image` y un `sitemap.xml` con la
dirección definitiva.

## Marcadores que hay que cambiar antes de publicar

| Marcador | Dónde | Cambiar por |
|---|---|---|
| `<numero>` en `https://wa.me/<numero>` | `index.html` (7 enlaces) | Número de WhatsApp de HG con indicativo, sin `+` ni espacios: `57` y los diez dígitos |
| `VIDEO_1` a `VIDEO_4` | `index.html`, sección Videos | Identificador de cada video en YouTube |
| `<precio por definir>` | `index.html`, sección Ediciones | Precio de cada edición |
| `<token>` | Comentario en el `<head>` de las dos páginas | Solo si no se usa Cloudflare Pages |
| `<NIT>`, `<dirección>`, `<correo de contacto para datos>`, `<plazo>`, `<fecha de aprobación>`, `<forma de aceptación...>`, `<datos que agreguen el Gestor...>` | `politica-de-datos.html` | Los datos reales, tras la revisión legal |
| Aviso "Versión preliminar" | `politica-de-datos.html` | Quitarlo cuando la política esté aprobada |

Para encontrarlos todos:

```powershell
Select-String -Path *.html -Pattern '<numero>|VIDEO_\d|precio por definir|&lt;|<token>'
```

## Lo que el equipo debe decidir

1. **Dominio.** Si se compra uno (es un gasto) y cuál. Mientras tanto, el subdominio gratis.
2. **Dónde se publica.** Cloudflare Pages o GitHub Pages, y con qué cuenta.
3. **Precios** de Básica, Pro y Plus.
4. **Qué trae cada edición.** El sitio dice lo que deriva hoy el POS: Básica sin módulos premium; Pro con
   alguno de los premium (asistente de IA, nube, DIAN y facturación electrónica); Plus con todos y más de una
   caja. Confirmarlo con Hander, Isa y Jhoel.
5. **Número de WhatsApp** de HG para ventas.
6. **Videos:** subirlos a YouTube (o donde se decida) y pasar los enlaces. Revisar antes el pendiente IA-11
   del POS, que no sale en los videos.
7. **Revisión legal de la política de datos** por alguien que sepa de protección de datos en Colombia,
   completar lo que guardan el Gestor y el POS, y decidir cómo acepta el cliente.

## Reglas de contenido

- Nada que no exista hoy en el POS. La DIAN **no** está conectada: se dice "lista para conectar con tu
  proveedor". Bre-B no se menciona.
- Ningún instalador para descargar.
- Ningún dato personal, IP, correo ni teléfono real en el código.
- Trato de "tú", como en los videos.
- Sin estilos ni scripts en línea, para que la CSP de `_headers` siga funcionando.
