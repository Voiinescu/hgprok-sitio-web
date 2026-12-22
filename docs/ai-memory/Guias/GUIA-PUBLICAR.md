# Guia: ver, cambiar y publicar el sitio

Comprobado el 2026-12-20: publicar con GitHub Pages y la revision en el navegador. Sin probar todavia:
dominio propio y analitica.

## Ver el sitio

- **Publicado:** `https://voiinescu.github.io/hgprok-sitio-web/`
- **En tu equipo, sin internet:** abrir `index.html` con el navegador (doble clic). La 404 solo se ve bien
  publicada.

## Cambiar algo y publicarlo

1. Traer lo ultimo: `git pull`
2. Editar los archivos.
3. Revisar en el navegador abriendo `index.html`. Achicar la ventana hasta el ancho de un celular (o usar el
   modo celular de las herramientas del navegador, F12) y comprobar que no aparezca scroll hacia el lado.
4. Subir:

```powershell
git add -A
git commit -m "Que cambio"
git push
```

5. En uno o dos minutos el cambio sale en el mismo enlace. El avance se ve en la pestana **Actions** del
   repositorio ("pages build and deployment").
6. Anotarlo en la boveda ([[EQUIPO#Que anotar y donde]]).

**Deshacer un cambio ya publicado:** `git revert <commit>` y `git push`. Nunca `push --force` sobre `main`.

## Cambiar cada marcador

Para encontrarlos todos:

```powershell
Select-String -Path *.html -Pattern '<numero>|VIDEO_\d|precio por definir|&lt;|<token>'
```

### Numero de WhatsApp (WEB-03)

Cambiar `<numero>` en `index.html`, `manual.html`, `colabora.html` y en la constante `NUMERO` de `js/atiende.js` por el numero con indicativo de Colombia, sin `+`, sin
espacios ni guiones: `57` seguido de los diez digitos. Lo que va despues de `?text=` es el mensaje que llega ya
escrito; no se toca.

Con un buscar y reemplazar del editor (buscar `wa.me/<numero>`, reemplazar por `wa.me/57XXXXXXXXXX`) se cambian
todos de una vez. Despues, probar un boton desde el celular.

### Precios (WEB-04)

Estan en la seccion Precios de `index.html`. Cada plazo aparece tres veces: el precio por mes en su barra (`plazo-N`), el
total con su equivalencia y ahorro (`abono-N`) y el mensaje de WhatsApp de su boton. La altura de cada barra esta en
`css/sitio.css` (`.plazo-N .barra-mes`) y es proporcional al precio por mes. Para quitar un plazo se borran su `plazo-N` y
su `abono-N`. Al aprobarlos, quitar los marcadores del final de la seccion y el de `terminos.html`.

### Redes (WEB-15)

En el pie de las cinco paginas, a cada `<a class="red">` ponerle `href="https://..."` y `rel="noopener"`, y dejar en
`aria-label` solo el nombre. Borrar las que no existan y el marcador.

### Municipios con soporte

Van en dos sitios: la lista del letrero en `index.html` (`#via-destinos`) y `CON_SOPORTE` en `js/atiende.js`. Si es de
fuera de Boyaca, agregarlo tambien al `<datalist id="municipios">`.

### Videos (WEB-06)

En `index.html`, seccion Videos, cambiar `VIDEO_1` a `VIDEO_4` en cada `href`. Si el video es un Short, cambiar
toda la direccion por la que da YouTube al compartir. El orden es el de la bitacora de videos del POS: 1 los 40
negocios, 2 lo que nos hace diferentes, 3 todo lo que hace, 4 el resumen.

### Politica de datos (WEB-07)

En `politica-de-datos.html`:

1. Cambiar cada `<span class="marcador">&lt;...&gt;</span>` por el dato real (sin el `span`).
2. Cuando este aprobada, borrar el bloque `<div class="aviso-borrador">` y su comentario.
3. Cambiar la fecha de la linea "Version del ...".

## Analitica (WEB-09)

1. Crear el sitio en Cloudflare > Web Analytics > Add a site, con la direccion publicada.
2. Copiar el token que da Cloudflare.
3. En el `<head>` de `index.html` y `politica-de-datos.html`, sacar la linea `<script ... beacon.min.js ...>` del
   comentario y cambiar `<token>` por el token. El token de Web Analytics es publico por diseno; no es un secreto.

## Dominio propio

Solo si el equipo lo compra (WEB-08).

1. En GitHub: Settings > Pages > Custom domain, escribir el dominio y guardar. GitHub crea un archivo `CNAME` en
   el repositorio.
2. En quien vendio el dominio: un registro `CNAME` de `www` hacia `voiinescu.github.io`, y para el dominio sin
   `www` los registros `A` que indica la documentacion de GitHub Pages.
3. Cuando GitHub lo deje, marcar **Enforce HTTPS**.
4. En `404.html`, volver las rutas a la raiz: `/hgprok-sitio-web/css/` a `/css/`, `/hgprok-sitio-web/img/` a
   `/img/` y el enlace de inicio a `/`.
5. Agregar `og:url`, `og:image` y `sitemap.xml` con la direccion nueva (WEB-11).
6. Cambiar el enlace en `README.md`, [[ACTUAL]] y esta guia.

## Pasarse a Cloudflare Pages

Opcion si algun dia se quieren las cabeceras de seguridad de `_headers` o la analitica sin tocar el HTML.

1. Cloudflare > Workers & Pages > Create > Pages > conectar el repositorio de GitHub, rama `main`, sin comando de
   compilacion y carpeta de salida `/`.
2. Queda en `https://<proyecto>.pages.dev`. Las rutas de la 404 vuelven a la raiz (paso 4 de arriba).
3. Activar Web Analytics desde el panel del proyecto.
4. Anotar la decision en [[DECISIONES]]: reemplaza "GitHub Pages en un repositorio publico".
