# 2026-12-22 Propuesta 5: Atiende

Quien: Maikol (con Claude). Pendiente: WEB-13.

## Por que

Ninguna de las cuatro propuestas convencio a Maikol. Le gusto la seccion de videos y el "Pruebalo tu" de la 2; la
que menos, la 3 (distribucion, letra y acabado). En general las sintio estaticas y parecidas a cualquier web hecha
con IA. Puestas lado a lado se ve la causa: las cuatro comparten carbon, tiquete, letra del sistema, las mismas ocho
secciones y los mismos textos.

## Que se hizo

- `propuestas/5-atiende/`: `index.html`, `politica-de-datos.html`, `css/sitio.css`, `js/atiende.js`,
  `js/personas.js`, `img/dibujos.svg` y `fuentes/`.
- **Atiende a tres clientes.** Arrastrar productos al lector, cobrar, dar las vueltas y, con el tercero, usar un
  modulo que el perfil del POS enciende para ese negocio. En el segundo se va el internet. Seis negocios.
- **Cierre de caja** con el nombre que escribe el visitante; se puede guardar como imagen. No se guarda ni se envia.
- **La fractura del emblema** es la transicion entre negocios.
- **Videos** en cuatro carteles que se abren; siguen los enlaces `VIDEO_1` a `VIDEO_4`.

## Segunda pasada, el mismo dia

A Maikol le encanto el juego. Pidio cambiar dos cosas: la distribucion de los 40 negocios (un muro de letras) y la
letra, que sintio brutalista. Queria algo mas agradable, ni minimalista ni exagerado.

- **Letra.** Sale Anybody y todo queda en Bricolage Grotesque, en minusculas y mas pequena. El nombre largo primero
  se angosta y luego baja de tamano.
- **Estanteria.** Los 40 van en repisas, cada uno con su dibujo y su etiqueta de precio del color de la familia. Al
  tocar uno se abre su gaveta con unidad, modulos e impuestos. Al elegir una familia, pasa al primer estante.
- **Por dentro.** Los diez grupos de modulos en una pantalla del POS; se marcan los que usa el negocio elegido
  (mismo mapeo de la propuesta 2, que sigue por revisar).
- **Un ojo en la caja.** Bitacora que delata un cambio y asistente con respuestas de ejemplo.
- **Ediciones** en tres bolsas, **preguntas** (nueve) y **politica de datos**, con los textos de la propuesta 2.
- 63 dibujos en `img/dibujos.svg` y 3 clientes. Productos, precios y clientes son de ejemplo y la pagina lo dice.

## Tercera pasada, el mismo dia

Maikol pidio tres cambios antes de mandarla al equipo.

- **Bolsa sin la G.** Imitar el emblema se veia poco serio; queda la bolsa sola.
- **Personajes nuevos.** Los tres se redibujaron en `js/personas.js`: luz y sombra, iris y parpado, arrugas, mechones
  y ropa. Parpadean, mueven las cejas y siguen el cursor. Don Jairo lleva ruana y sombrero de fieltro.
- **Quienes somos** (`#nosotros`). Cinco carnes de estudiante con el nombre y lo que hace cada uno (de `CLAUDE.md`), en
  orden alfabetico. Debajo, un letrero de carretera: se escribe el municipio y aparece ahi. Los 123 municipios salen
  del DANE en el POS. No se promete soporte en ninguno: la lista `CON_SOPORTE` de `js/atiende.js` esta vacia.
- Faltan la carrera de cada uno y los municipios con soporte (WEB-14); van como marcador.

## Que se comprobo

- Con Playwright: los seis negocios completos, tres a 390 px y tres a 1280 px, sin errores de consola. Los 40 abren
  su gaveta debajo de su fila.
- Sin scroll hacia el lado a 360, 390, 768, 1024, 1280 y 1920 px. Sin JavaScript se leen los 40 y los diez grupos.
- No se probo en un celular de verdad.

## Que queda

- No esta en `propuestas/index.html` ni publicada: falta el visto bueno de Maikol.
- Aprobar la letra alojada; ver [[DECISIONES#Letra alojada en la propuesta 5]].
