/* HGprok · Propuesta 3 «Abre la persiana»
   El sitio completo funciona sin este archivo: cada negocio es un <details> con su enlace de WhatsApp.
   Lo único que hace es recordar el negocio que abriste y ponerlo en los botones de WhatsApp de la barra,
   del cierre y del celular, y cerrar los demás rótulos donde el navegador no conoce <details name>. */
(function () {
  "use strict";

  var NUMERO = "<numero>";
  var BASE = "Hola, quiero saber más de HGprok para mi negocio";

  document.documentElement.classList.add("js");

  var rotulos = document.querySelectorAll(".rotulo-negocio");
  var botones = document.querySelectorAll(".js-wa");
  var sinNombre = !("name" in HTMLDetailsElement.prototype);

  function minuscula(texto) {
    return texto.charAt(0).toLowerCase() + texto.slice(1);
  }

  function ponerNegocio(nombre) {
    var mensaje = nombre ? "Hola, mi negocio es: " + nombre + ". Quiero saber más de HGprok" : BASE;
    var enlace = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensaje);
    for (var i = 0; i < botones.length; i++) {
      var b = botones[i];
      b.href = enlace;
      var base = b.getAttribute("data-texto-base");
      if (base) {
        b.textContent = nombre ? "Escríbenos: mi negocio es " + minuscula(nombre) : base;
        b.classList.remove("cambio");
        void b.offsetWidth;
        b.classList.add("cambio");
      }
    }
  }

  for (var i = 0; i < rotulos.length; i++) {
    rotulos[i].addEventListener("toggle", function (evento) {
      var abierto = evento.currentTarget;
      if (!abierto.open) return;
      if (sinNombre) {
        for (var j = 0; j < rotulos.length; j++) {
          if (rotulos[j] !== abierto) rotulos[j].open = false;
        }
      }
      var nombre = abierto.querySelector(".rn-nombre");
      if (nombre) ponerNegocio(nombre.textContent.trim());
    });
  }
})();
