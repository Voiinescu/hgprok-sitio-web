# 2026-12-20 Publicacion en GitHub Pages

Quien: Maikol (con Claude). Pendiente: WEB-02.

## Que se hizo

- GitHub CLI instalado con `winget` y sesion iniciada con `gh auth login`.
- Autor del commit cambiado al correo privado de GitHub antes de subir, porque el repositorio es publico.
- Repositorio publico `Voiinescu/hgprok-sitio-web` creado y subido con `gh repo create ... --public --push`.
- GitHub Pages activado desde `main` y la raiz. El primer intento dio `Not Found` porque el comando llevaba
  `<tu-usuario>` sin cambiar; con `repos/{owner}/{repo}/pages` funciono.
- Rutas de la 404 cambiadas a `/hgprok-sitio-web/css/`, `/hgprok-sitio-web/img/` y `/hgprok-sitio-web/`
  (commit `7e7cc18`), porque en GitHub Pages el sitio vive en esa carpeta.

## Que se comprobo

- `https://voiinescu.github.io/hgprok-sitio-web/` abre con estilos y logo y muestra los 40 negocios.
- La politica abre con sus 11 secciones.
- A 375 px, inicio y politica sin scroll hacia el lado.
- Antes del commit `7e7cc18`, una direccion inexistente mostraba la 404 sin estilos; ese commit lo corrige.
- Los botones de WhatsApp llevan a `wa.me/%3Cnumero%3E`: no abren chat hasta WEB-03.

## Que queda

- Invitar al equipo como colaboradores (WEB-10).
- Decisiones del equipo: WEB-03 a WEB-08.
