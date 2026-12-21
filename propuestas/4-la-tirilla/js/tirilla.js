/* HGprok · Propuesta 4 «La Tirilla»
   Sin este archivo la página se lee completa: cada negocio abre WhatsApp, el teclado usa enlaces y la bitácora
   muestra sus huellas. Con él:
   1. Tocar un negocio imprime su perfil (al lado en escritorio, debajo del renglón en el celular) y pone el
      negocio en los botones de WhatsApp. No se guarda nada: ni cookies ni almacenamiento local.
   2. La demostración de la bitácora recalcula de verdad las huellas SHA-256 con la criptografía del navegador.
   3. El teclado de función imprime la lista de la tecla sin saltar de lugar.
   4. El reloj de la barra (celular) muestra la hora de la sección que estás viendo, y el LED de la impresora se
      apaga mientras ves «Se cae el internet». */
(function () {
  "use strict";

  var NUMERO = "<numero>";
  var BASE = "Hola, quiero saber más de HGprok para mi negocio";
  var raiz = document.documentElement;
  raiz.classList.add("js");

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function minuscula(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }
  function enlaceWa(mensaje) {
    return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensaje);
  }
  var escritorio = window.matchMedia("(min-width: 60rem)");

  /* 1. Perfil del negocio */
  var perfil = $("#perfil");
  var margenPerfil = $(".margen-perfil");
  var botones = $$(".js-wa");
  var elegido = null;

  function ponerNegocio(nombre) {
    var href = enlaceWa("Hola, mi negocio es: " + nombre + ". Quiero saber más de HGprok");
    botones.forEach(function (b) {
      b.href = href;
      var base = b.getAttribute("data-texto-base");
      if (base) {
        b.textContent = "Escríbenos: mi negocio es " + minuscula(nombre);
        b.classList.remove("cambio");
        void b.offsetWidth;
        b.classList.add("cambio");
      }
    });
  }

  function colocarPerfil() {
    if (!perfil || !elegido) return;
    if (escritorio.matches) {
      if (perfil.parentNode !== margenPerfil) margenPerfil.appendChild(perfil);
    } else if (perfil.parentNode !== elegido.parentNode) {
      elegido.parentNode.appendChild(perfil);
    }
  }

  function imprimirPerfil(a) {
    var nombre = $(".ng-nombre", a).textContent.trim();
    var numero = $(".ng-num", a).textContent.trim();
    var modulos = (a.getAttribute("data-modulos") || "").split("|").filter(Boolean);

    if (elegido) elegido.classList.remove("elegido");
    elegido = a;
    a.classList.add("elegido");

    perfil.textContent = "";
    perfil.appendChild(crear("p", "pf-cabeza", "Perfil · " + numero));
    perfil.appendChild(crear("p", "pf-nombre", nombre));
    perfil.appendChild(crear("p", "pf-unidad", "Venta por " + a.getAttribute("data-unidad")));
    var lista = crear("ul", "pf-modulos");
    modulos.forEach(function (m) { lista.appendChild(crear("li", "", m)); });
    perfil.appendChild(lista);
    perfil.appendChild(crear("p", "pf-base", "Además: caja, inventario, clientes, compras y reportes."));
    var boton = crear("a", "boton boton-wa", "Escríbenos: mi negocio es " + minuscula(nombre));
    boton.href = a.href;
    boton.rel = "noopener";
    perfil.appendChild(boton);

    colocarPerfil();
    perfil.classList.remove("imprimiendo");
    void perfil.offsetWidth;
    perfil.classList.add("imprimiendo");
    ponerNegocio(nombre);

    if (!escritorio.matches) {
      var caja = perfil.getBoundingClientRect();
      if (caja.bottom > window.innerHeight - 64) {
        perfil.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }

  if (perfil && margenPerfil) {
    $$(".catalogo .negocio").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        imprimirPerfil(a);
      });
    });
    var alCambiar = function () { colocarPerfil(); };
    if (escritorio.addEventListener) escritorio.addEventListener("change", alCambiar);
    else if (escritorio.addListener) escritorio.addListener(alCambiar);
  }

  /* 2. Bitácora con huellas SHA-256 */
  var demo = $("#demo");
  var registros = $$("#registros .registro");
  var estado = $("#demo-estado");
  var alterar = $("#alterar");
  var restaurar = $("#restaurar");
  var cripto = window.crypto && window.crypto.subtle;

  function hex(buffer) {
    return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function sha256(texto) {
    return cripto.digest("SHA-256", new TextEncoder().encode(texto)).then(hex);
  }

  function verificar(alterada) {
    var previa = "HGprok";
    var primeraRota = 0;
    var cadena = Promise.resolve();
    registros.forEach(function (r, i) {
      cadena = cadena.then(function () {
        var texto = alterada && r.hasAttribute("data-alterado") ? r.getAttribute("data-alterado") : r.getAttribute("data-texto");
        return sha256(previa + "|" + texto).then(function (h) {
          previa = h;
          var rota = h !== r.getAttribute("data-huella");
          r.classList.toggle("rota", rota);
          if (rota && !primeraRota) primeraRota = i + 1;
        });
      });
    });
    return cadena.then(function () {
      demo.classList.toggle("rota", primeraRota > 0);
      estado.textContent = primeraRota ? "Alterada desde el registro " + ("0" + primeraRota).slice(-2) : "Cuadra";
    });
  }

  function mostrarValor(alterada) {
    registros.forEach(function (r) {
      if (!r.hasAttribute("data-alterado")) return;
      var valor = $(".rg-valor", r);
      if (!valor.getAttribute("data-original")) valor.setAttribute("data-original", valor.textContent);
      valor.textContent = alterada ? r.getAttribute("data-valor-alterado") : valor.getAttribute("data-original");
      r.classList.toggle("cambiado", alterada);
    });
  }

  if (demo && registros.length && alterar && restaurar) {
    if (!cripto || !window.TextEncoder) {
      $(".demo-acciones").hidden = true;
    } else {
      verificar(false);
      alterar.addEventListener("click", function () {
        mostrarValor(true);
        verificar(true).then(function () {
          alterar.hidden = true;
          restaurar.hidden = false;
          restaurar.focus();
        });
      });
      restaurar.addEventListener("click", function () {
        mostrarValor(false);
        verificar(false).then(function () {
          restaurar.hidden = true;
          alterar.hidden = false;
          alterar.focus();
        });
      });
    }
  }

  /* 3. Teclado de función */
  var teclas = $$(".tecla");
  function activarTecla(tecla, animar) {
    var id = tecla.getAttribute("href").slice(1);
    teclas.forEach(function (t) { t.setAttribute("aria-current", t === tecla ? "true" : "false"); });
    $$(".impreso").forEach(function (p) {
      var activo = p.id === id;
      p.classList.toggle("activo", activo);
      if (activo && animar) {
        p.classList.remove("activo");
        void p.offsetWidth;
        p.classList.add("activo");
      }
    });
  }
  if (teclas.length) {
    var inicial = teclas.filter(function (t) { return t.getAttribute("href") === location.hash; })[0] || teclas[0];
    activarTecla(inicial, false);
    teclas.forEach(function (t) {
      t.addEventListener("click", function (e) {
        e.preventDefault();
        activarTecla(t, true);
        if (!escritorio.matches) {
          var destino = document.getElementById(t.getAttribute("href").slice(1));
          var caja = destino.getBoundingClientRect();
          if (caja.top > window.innerHeight - 120) destino.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      });
    });
  }

  /* 4. Reloj de la jornada y LED */
  var hora = $(".reloj-hora");
  var evento = $(".reloj-texto");
  var secciones = $$(".tx[data-hora]");
  if ("IntersectionObserver" in window && secciones.length) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        var s = e.target;
        if (hora) hora.textContent = s.getAttribute("data-hora");
        if (evento) evento.textContent = s.getAttribute("data-evento");
        raiz.classList.toggle("sin-red", s.id === "diferencias");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach(function (s) { observador.observe(s); });
  }

  if (!botones.length) return;
  botones.forEach(function (b) { if (!b.href) b.href = enlaceWa(BASE); });
})();
