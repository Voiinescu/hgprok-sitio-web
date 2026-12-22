# 2026-12-22: Atiende pasa a ser el sitio principal

Pedido de Maikol: dejar la propuesta 5 como definitiva, quitar las otras, poner los precios para que el equipo decida, los
municipios con soporte y un pie completo como el de las empresas grandes.

## Que se hizo

- `propuestas/5-atiende/` paso a la raiz, sin `noindex`. Se borraron `propuestas/` y la primera version; estan en el
  commit `d659aaf`.
- **Precios:** cinco barras que muestran cuanto sale cada mes y sirven de selector, sin JavaScript. Al lado, el total, el
  ahorro y el boton. Debajo, el vitalicio y lo que se agrega aparte. Las tres ediciones dejaron de mostrarse; el porque
  esta en [[DECISIONES#Un solo programa y cinco plazos en Precios]].
- **Nosotros:** Ingenieria de Sistemas en Tunja; letrero con Tunja, Raquira, Paz de Ariporo y Tame. El buscador reconoce
  los 123 municipios de Boyaca mas esos dos.
- **Pie nuevo** en las cinco paginas, con redes sin enlace todavia.
- **Paginas nuevas:** `manual.html` (generada de las fichas del asistente del POS), `terminos.html` (resumen del contrato
  del instalador) y `colabora.html`.
- La 404 usa el diseno nuevo.

## Que se probo

En el navegador, con el servidor local: las cinco paginas a 360, 390, 768, 1024, 1280 y 1920 px sin scroll hacia el lado,
sin recursos rotos ni errores de consola; enlaces internos y anclas; los seis negocios del juego de principio a fin; los
cinco plazos con raton y teclado; el letrero y el buscador del manual.

Sin probar: un celular real. Sin revisar por Hander: que cada paso del manual coincida con su pantalla (WEB-17).
