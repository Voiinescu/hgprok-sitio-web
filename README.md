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
| Manual de usuario | https://voiinescu.github.io/hgprok-sitio-web/manual.html |
| Colabora con nosotros | https://voiinescu.github.io/hgprok-sitio-web/colabora.html |
| Términos de uso | https://voiinescu.github.io/hgprok-sitio-web/terminos.html |
| Política de privacidad | https://voiinescu.github.io/hgprok-sitio-web/politica-de-datos.html |
| Repositorio | https://github.com/Voiinescu/hgprok-sitio-web |

Para verlo sin internet, en tu propio equipo, basta con abrir `index.html` con el navegador.

> Hoy es una **versión preliminar**: los precios son una propuesta que el equipo todavía no aprueba, el
> número de WhatsApp, las redes y los enlaces de los videos son marcadores, y los textos legales esperan revisión. Ver [lo que falta](#lo-que-falta).

## Qué tiene

La página de inicio va de arriba abajo así:

1. **El mostrador:** eliges un negocio y atiendes a tres clientes. Escaneas, cobras, das vueltas y cierras caja.
2. **Los 40 negocios** en una estantería. Cada uno muestra lo que HGprok le enciende.
3. **Módulos** en diez grupos.
4. **Razones:** la bitácora y el asistente, para tocarlos.
5. **Precios:** un solo programa, cinco plazos, un plan vitalicio y lo que se agrega aparte.
6. **Videos:** los cuatro videos verticales hechos para redes.
7. **Nosotros:** los cinco del equipo y los municipios con soporte.
8. **Preguntas frecuentes** y **contacto** por WhatsApp.

Aparte están el **manual de usuario**, **colabora**, los **términos de uso** y la **política de privacidad**.

## Cómo está hecho

- HTML, CSS y JavaScript propio. Sin backend, sin librerías, sin nada de otros sitios y sin cookies.
- Pesa unos 300 KB sin comprimir. Sin JavaScript se leen todos los textos, los negocios y los módulos.
- Pensado primero para el celular y con buen contraste.
- Se publica gratis con GitHub Pages, desde la rama `main` y la raíz del repositorio.

| Archivo | Qué es |
|---|---|
| `index.html` | Página de inicio |
| `manual.html` | Manual de usuario, módulo por módulo |
| `colabora.html` | Maneras de colaborar |
| `terminos.html` | Términos de uso |
| `politica-de-datos.html` | Política de tratamiento de datos |
| `404.html` | Página para direcciones que no existen |
| `css/sitio.css` | Todos los estilos |
| `js/atiende.js`, `js/personas.js` | El mostrador, la estantería y las demás partes que se tocan; los tres personajes |
| `js/manual.js` | El buscador del manual |
| `img/dibujos.svg` | Todos los dibujos |
| `img/emblema-hg.png` | Emblema de HG |
| `fuentes/` | Bricolage Grotesque y su licencia abierta |
| `_headers` | Cabeceras de seguridad, solo si algún día se pasa a Cloudflare Pages |
| `.nojekyll` | Le dice a GitHub Pages que sirva los archivos tal cual |
| `docs/ai-memory/` | Bóveda del proyecto: estado, pendientes, decisiones, guías y bitácora |
| `herramientas/generar-manual.py` | Arma el manual desde las fichas del asistente del POS |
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
| Aprobar los precios, decir si llevan IVA y poner los que faltan | WEB-04 |
| Confirmar qué trae el plan y qué se agrega aparte | WEB-05 |
| Subir los videos y poner sus enlaces | WEB-06 |
| Revisión legal de la política y los términos, y completar sus datos | WEB-07 |
| Decidir si se compra un dominio propio | WEB-08 |
| Enlaces de las redes sociales | WEB-15 |
| Condiciones para colaborar | WEB-16 |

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
