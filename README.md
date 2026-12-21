# Sitio web de HGprok

Página pública de **HGprok**, el punto de venta de HG Technology para 40 tipos de negocio en Colombia.
Su trabajo es uno solo: que un dueño de negocio entienda en pocos minutos qué hace HGprok, si sirve para su
negocio, qué edición le conviene y cómo escribirnos por WhatsApp.

## Abrir el sitio

**https://voiinescu.github.io/hgprok-sitio-web/**

Funciona en el celular y en el computador. Se puede compartir tal cual con el equipo o con clientes.

| Página | Enlace |
|---|---|
| Inicio | https://voiinescu.github.io/hgprok-sitio-web/ |
| Política de datos | https://voiinescu.github.io/hgprok-sitio-web/politica-de-datos.html |
| Propuestas de diseño | https://voiinescu.github.io/hgprok-sitio-web/propuestas/ |
| Repositorio | https://github.com/Voiinescu/hgprok-sitio-web |

Para verlo sin internet, en tu propio equipo, basta con abrir `index.html` con el navegador.

> Hoy es una **versión preliminar**: los precios, el número de WhatsApp y los enlaces de los videos son
> marcadores, y la política de datos espera la revisión legal. Ver [lo que falta](#lo-que-falta).

**Rediseño en revisión:** en `/propuestas/` están las propuestas de diseño para el nuevo sitio, cada una
completa y con un aviso amarillo arriba. Ábrelas en el celular y en el computador y cuéntanos cuál te gusta.
La página principal no cambia hasta que el equipo elija.

## Qué tiene

La página de inicio va de arriba abajo así:

1. **Portada:** "Un POS para cada negocio" y el botón de WhatsApp.
2. **Los 40 negocios** en sus siete familias, con los mismos nombres que muestra el POS.
3. **Lo que nos hace diferentes:** se adapta al negocio, funciona sin internet, cuida la plata, impuestos de
   Colombia, asistente, factura con QR, pantallas de apoyo y mensajes claros.
4. **Módulos** por grupo: vender, cobrar, inventario, clientes, restaurantes, servicios, hospedaje,
   mayoristas, números y administrar.
5. **Ediciones** Básica, Pro y Plus.
6. **Videos:** los cuatro videos verticales hechos para redes.
7. **Preguntas frecuentes.**
8. **Contacto** por WhatsApp.

Aparte está la **política de datos**, basada en el borrador del piloto.

## Cómo está hecho

- HTML y CSS planos. Sin JavaScript, sin backend, sin fuentes ni librerías externas y sin cookies.
- Pesa unos 60 KB en total y carga rápido incluso con datos móviles.
- Pensado primero para el celular y con buen contraste.
- Se publica gratis con GitHub Pages, desde la rama `main` y la raíz del repositorio.

| Archivo | Qué es |
|---|---|
| `index.html` | Página de inicio |
| `politica-de-datos.html` | Política de tratamiento de datos |
| `404.html` | Página para direcciones que no existen |
| `css/sitio.css` | Todos los estilos |
| `img/emblema-hg.png` | Emblema de HG |
| `_headers` | Cabeceras de seguridad, solo si algún día se pasa a Cloudflare Pages |
| `.nojekyll` | Le dice a GitHub Pages que sirva los archivos tal cual |
| `docs/ai-memory/` | Bóveda del proyecto: estado, pendientes, decisiones, guías y bitácora |
| `propuestas/` | Propuestas de rediseño, una carpeta por propuesta, sin aparecer en buscadores |
| `herramientas/generar-perfiles.py` | Arma la lista de los 40 negocios desde el catálogo del POS |

## Cómo cambiar algo

1. Editar el archivo en tu equipo y revisarlo abriendo `index.html` en el navegador.
2. Guardar y subir:

```powershell
git add -A
git commit -m "Qué cambió"
git push
```

3. En uno o dos minutos GitHub Pages publica el cambio en el mismo enlace.

El paso a paso, con cómo cambiar cada marcador, está en
[`docs/ai-memory/Guias/GUIA-PUBLICAR.md`](docs/ai-memory/Guias/GUIA-PUBLICAR.md).

## Lo que falta

Cada punto tiene su código en [`docs/ai-memory/PENDIENTES.md`](docs/ai-memory/PENDIENTES.md).

| Qué | Código |
|---|---|
| Número de WhatsApp de ventas | WEB-03 |
| Precios de Básica, Pro y Plus | WEB-04 |
| Confirmar qué trae cada edición | WEB-05 |
| Subir los videos y poner sus enlaces | WEB-06 |
| Revisión legal de la política de datos y completar sus datos | WEB-07 |
| Decidir si se compra un dominio propio | WEB-08 |

## Reglas que no se rompen

- Nada que no exista hoy en el POS. La DIAN **no** está conectada: se dice "lista para conectar con tu
  proveedor". Bre-B no se menciona.
- Ningún instalador para descargar.
- Ningún dato personal, IP, correo ni teléfono real. El repositorio es público.
- Trato de "tú", como en los videos.
- Sin estilos ni scripts en línea.
- El sitio nunca va en el servidor del Panel.

Antes de trabajar en el sitio, persona o asistente de IA, leer
[`docs/ai-memory/INDICE.md`](docs/ai-memory/INDICE.md).
