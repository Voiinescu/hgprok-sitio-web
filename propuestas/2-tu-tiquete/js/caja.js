/* HGprok · Propuesta 2 «Tu tiquete».
   Sin librerías y sin enviar nada a ningún lado: todo pasa en el navegador.
   Sin este archivo la página se lee completa; aquí solo se agregan el buscador, el tiquete y las pruebas. */
(function () {
  "use strict";

  var raiz = document.documentElement;
  raiz.classList.add("js");

  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NUMERO = "<numero>";

  function $(selector, base) { return (base || document).querySelector(selector); }
  function $$(selector, base) { return Array.prototype.slice.call((base || document).querySelectorAll(selector)); }

  function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function pesos(valor) {
    return "$ " + valor.toLocaleString("es-CO").replace(/,/g, ".");
  }

  function reiniciarAnimacion(elemento, clase) {
    elemento.classList.remove(clase);
    void elemento.offsetWidth;
    elemento.classList.add(clase);
  }

  /* ---------- Estado de la visita ---------- */

  var estado = {
    negocio: null,
    edicion: null,
    pruebas: []
  };

  var papel = $("[data-papel]");
  var impresora = $("#impresora");
  var cajonBoton = $(".cajon-boton");
  var cuentaLineas = $("[data-lineas]");
  var listaPruebas = $("[data-pruebas]");

  function contarLineas() {
    var n = $$(".tq-lista li, .tq-pruebas li:not(.tq-vacio)", papel).length;
    cuentaLineas.textContent = n + (n === 1 ? " línea" : " líneas");
    reiniciarAnimacion(cuentaLineas, "pulso");
  }

  function agregarLinea(clave, texto, valor, ambar) {
    if (estado.pruebas.indexOf(texto) === -1) {
      estado.pruebas.push(texto);
    }
    var existente = $('[data-clave="' + clave + '"]', listaPruebas);
    var vacio = $(".tq-vacio", listaPruebas);
    if (vacio) { vacio.remove(); }
    var li = existente || document.createElement("li");
    li.setAttribute("data-clave", clave);
    li.className = ambar ? "tq-ambar" : "";
    li.innerHTML = "";
    var a = document.createElement("span");
    a.textContent = texto;
    var b = document.createElement("span");
    b.textContent = valor;
    li.appendChild(a);
    li.appendChild(b);
    if (!existente) { listaPruebas.appendChild(li); }
    reiniciarAnimacion(li, "nueva");
    contarLineas();
    actualizarMensajes();
  }

  /* ---------- Mensaje de WhatsApp con el tiquete ---------- */

  var nombresEdicion = { basica: "Básica", pro: "Pro", plus: "Plus" };

  function actualizarMensajes() {
    var partes = [];
    if (estado.negocio) {
      partes.push("Hola, mi negocio es: " + estado.negocio + ".");
    } else {
      partes.push("Hola, quiero saber más de HGprok para mi negocio.");
    }
    if (estado.edicion) {
      partes.push("Me interesa la edición " + nombresEdicion[estado.edicion] + ".");
    }
    if (estado.pruebas.length) {
      partes.push("En la página probé: " + estado.pruebas.map(function (t) {
        return t.charAt(0).toLowerCase() + t.slice(1);
      }).join(", ") + ".");
    }
    if (estado.negocio) {
      partes.push("Quiero saber más de HGprok.");
    }
    var enlace = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(partes.join(" "));
    $$(".js-enviar").forEach(function (a) { a.href = enlace; });

    var resumen = $("#resumen");
    var trozos = [];
    if (estado.negocio) { trozos.push(estado.negocio); }
    if (estado.edicion) { trozos.push("edición " + nombresEdicion[estado.edicion]); }
    if (estado.pruebas.length) { trozos.push(estado.pruebas.length + (estado.pruebas.length === 1 ? " prueba" : " pruebas")); }
    if (trozos.length) {
      resumen.textContent = "Tu tiquete: " + trozos.join(" · ");
      resumen.hidden = false;
    }
  }

  /* ---------- Buscador y familias ---------- */

  var buscador = $(".buscador");
  var campo = $("#buscar");
  var cuentaBuscador = $("#buscador-cuenta");
  var sinResultados = $("#sin-resultados");
  var familiaActiva = "";
  buscador.hidden = false;

  function filtrar() {
    var consulta = normalizar(campo.value);
    var visibles = 0;
    $$(".familia").forEach(function (familia) {
      var deEsta = 0;
      var familiaOk = !familiaActiva || familia.getAttribute("data-familia") === familiaActiva;
      $$(".negocios li", familia).forEach(function (li) {
        var nombre = normalizar(li.textContent);
        var ok = familiaOk && (!consulta || nombre.indexOf(consulta) !== -1);
        li.classList.toggle("fuera", !ok);
        if (ok) { deEsta += 1; }
      });
      familia.classList.toggle("vacia", deEsta === 0);
      visibles += deEsta;
    });
    sinResultados.hidden = visibles !== 0;
    cuentaBuscador.textContent = (consulta || familiaActiva)
      ? (visibles === 1 ? "1 negocio" : visibles + " negocios")
      : "";
  }

  campo.addEventListener("input", filtrar);

  $$(".fichas a").forEach(function (ficha) {
    ficha.addEventListener("click", function (evento) {
      evento.preventDefault();
      familiaActiva = ficha.getAttribute("data-familia") || "";
      $$(".fichas a").forEach(function (otra) {
        otra.setAttribute("aria-current", otra === ficha ? "true" : "false");
      });
      filtrar();
    });
  });

  /* ---------- Elegir negocio: se imprime el tiquete ---------- */

  function llenarLista(lista, valores) {
    lista.innerHTML = "";
    valores.forEach(function (valor) {
      var li = document.createElement("li");
      li.textContent = valor;
      lista.appendChild(li);
    });
  }

  var modulosTablero = $$(".grupo li");

  function encenderModulos(claves, nombre) {
    var encendidos = 0;
    modulosTablero.forEach(function (li) {
      var usa = li.getAttribute("data-usa");
      var on = !usa || usa.split(" ").some(function (c) { return claves.indexOf(c) !== -1; });
      li.classList.toggle("apagado", !on);
      if (on) { encendidos += 1; }
    });
    var cuenta = $("#modulos-cuenta");
    cuenta.innerHTML = "";
    var fuerte = document.createElement("strong");
    fuerte.textContent = nombre;
    cuenta.appendChild(fuerte);
    cuenta.appendChild(document.createTextNode(": " + encendidos + " de " + modulosTablero.length + " encendidos"));
    cuenta.hidden = false;
  }

  function elegirNegocio(enlace) {
    var nombre = enlace.textContent.trim();
    var modulos = (enlace.getAttribute("data-modulos") || "").split("|").filter(Boolean);
    var impuestos = (enlace.getAttribute("data-impuestos") || "").split("|").filter(Boolean);
    var claves = (enlace.getAttribute("data-claves") || "").split(" ");

    $$(".negocio[aria-current]").forEach(function (otro) { otro.removeAttribute("aria-current"); });
    enlace.setAttribute("aria-current", "true");

    estado.negocio = nombre;
    $("[data-etiqueta]", papel).textContent = "Tu negocio";
    $("[data-negocio]", papel).textContent = nombre;
    $("[data-unidad]", papel).textContent = enlace.getAttribute("data-unidad");
    llenarLista($("[data-modulos]", papel), modulos);
    llenarLista($("[data-impuestos]", papel), impuestos);

    $("[data-factura-negocio]", cajaFactura).textContent = "Impuestos · " + nombre;
    llenarLista($("[data-factura-impuestos]", cajaFactura), impuestos);

    encenderModulos(claves, nombre);

    var primeraVez = !raiz.classList.contains("con-negocio");
    raiz.classList.add("con-negocio");
    if (!sinMovimiento) { reiniciarAnimacion(papel, "imprimiendo"); }
    impresora.scrollTop = 0;
    if (primeraVez) { abrirCajon(true); }
    contarLineas();
    actualizarMensajes();
  }

  $$(".negocio").forEach(function (enlace) {
    enlace.addEventListener("click", function (evento) {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey) { return; }
      evento.preventDefault();
      elegirNegocio(enlace);
    });
  });

  /* ---------- Cajón del celular ---------- */

  cajonBoton.hidden = false;

  function abrirCajon(abrir) {
    impresora.classList.toggle("abierta", abrir);
    cajonBoton.setAttribute("aria-expanded", abrir ? "true" : "false");
  }

  cajonBoton.addEventListener("click", function () {
    abrirCajon(!impresora.classList.contains("abierta"));
  });

  /* ---------- Prueba 1: se cae el internet ---------- */

  var cajaRed = $('[data-prueba="internet"]');
  var red = $("[data-red]", cajaRed);
  var interruptor = $('[data-accion="red"]', cajaRed);
  var avisoRed = $("[data-aviso]", cajaRed);
  var textoEstado = $("[data-estado]");

  function pintarRed(conectada) {
    red.textContent = conectada ? "Con conexión" : "Sin conexión";
    red.classList.toggle("conectada", conectada);
    textoEstado.textContent = conectada ? "Con conexión" : "Sin conexión";
    raiz.classList.toggle("sin-conexion", !conectada);
  }

  pintarRed(true);
  avisoRed.textContent = "";

  interruptor.addEventListener("click", function () {
    var desconectar = interruptor.getAttribute("aria-pressed") !== "true";
    interruptor.setAttribute("aria-pressed", desconectar ? "true" : "false");
    pintarRed(!desconectar);
    avisoRed.textContent = "";
  });

  $('[data-accion="cobrar"]', cajaRed).addEventListener("click", function () {
    var sinRed = interruptor.getAttribute("aria-pressed") === "true";
    avisoRed.textContent = sinRed
      ? "Venta guardada en tu equipo. Sin internet, sigues vendiendo."
      : "Venta guardada. Ahora desconecta el internet y vuelve a cobrar.";
    reiniciarAnimacion(avisoRed, "nuevo");
    if (sinRed) { agregarLinea("internet", "Sin internet", "probado"); }
  });

  /* ---------- Prueba 2: cuida tu plata ---------- */

  var cajaPlata = $('[data-prueba="plata"]');
  var contado = $("[data-contado]", cajaPlata);
  var descuadre = $("[data-descuadre]", cajaPlata);
  var autorizacion = $("[data-autorizacion]", cajaPlata);
  var registro = $("[data-reg14]", cajaPlata);
  var alerta = $("[data-alerta]", cajaPlata);
  var botonContar = $('[data-accion="contar"]', cajaPlata);
  var botonAutorizar = $('[data-accion="autorizar"]', cajaPlata);
  var botonAlterar = $('[data-accion="alterar"]', cajaPlata);

  contado.textContent = "$ —";

  function odometro(elemento, hasta, alTerminar) {
    if (sinMovimiento) { elemento.textContent = pesos(hasta); alTerminar(); return; }
    var inicio = null;
    function paso(t) {
      if (inicio === null) { inicio = t; }
      var avance = Math.min(1, (t - inicio) / 250);
      elemento.textContent = pesos(Math.round(hasta * avance / 1000) * 1000);
      if (avance < 1) { window.requestAnimationFrame(paso); } else { alTerminar(); }
    }
    window.requestAnimationFrame(paso);
  }

  botonContar.addEventListener("click", function () {
    botonContar.disabled = true;
    odometro(contado, 248000, function () {
      descuadre.classList.add("visible");
      botonContar.classList.add("hecho");
      botonAutorizar.disabled = false;
      botonAutorizar.focus();
    });
  });

  botonAutorizar.addEventListener("click", function () {
    botonAutorizar.disabled = true;
    botonAutorizar.classList.add("hecho");
    autorizacion.classList.add("visible");
    botonAlterar.disabled = false;
    agregarLinea("arqueo", "Arqueo con descuadre", "autorizado", true);
    botonAlterar.focus();
  });

  botonAlterar.addEventListener("click", function () {
    botonAlterar.disabled = true;
    registro.classList.add("marcado");
    alerta.classList.add("visible");
    agregarLinea("bitacora", "Bitácora", "delata cambios");
  });

  /* ---------- Prueba 3: el asistente ---------- */

  var cajaAsistente = $('[data-prueba="asistente"]');
  var hilo = $("[data-hilo]", cajaAsistente);
  var respuestaViva = $("[data-respuesta]", cajaAsistente);
  var respuestas = {
    hoy: { pregunta: "¿Cómo va el negocio hoy?", texto: "Hoy llevas 46 ventas por $ 1.284.500." },
    mes: { pregunta: "¿Cuánto gané este mes?", texto: "Este mes llevas $ 3.920.000 de ganancia." }
  };
  var escritura = null;

  hilo.innerHTML = "";

  function escribir(burbuja, texto) {
    window.clearInterval(escritura);
    if (sinMovimiento) { burbuja.textContent = texto; return; }
    var i = 0;
    var paso = Math.max(1, Math.ceil(texto.length / (1200 / 18)));
    burbuja.classList.add("escribiendo");
    escritura = window.setInterval(function () {
      i += paso;
      burbuja.textContent = texto.slice(0, i);
      if (i >= texto.length) {
        window.clearInterval(escritura);
        burbuja.classList.remove("escribiendo");
      }
    }, 18);
    hilo.onclick = function () {
      window.clearInterval(escritura);
      burbuja.textContent = texto;
      burbuja.classList.remove("escribiendo");
    };
  }

  $$("[data-pregunta]", cajaAsistente).forEach(function (boton) {
    boton.addEventListener("click", function () {
      var r = respuestas[boton.getAttribute("data-pregunta")];
      $$("[data-pregunta]", cajaAsistente).forEach(function (otro) {
        otro.setAttribute("aria-pressed", otro === boton ? "true" : "false");
      });
      hilo.innerHTML = "";
      var tu = document.createElement("p");
      tu.className = "burbuja burbuja-tu";
      tu.textContent = r.pregunta;
      var hg = document.createElement("p");
      hg.className = "burbuja burbuja-hg";
      hg.setAttribute("aria-hidden", "true");
      hilo.appendChild(tu);
      hilo.appendChild(hg);
      respuestaViva.textContent = r.texto;
      escribir(hg, r.texto);
      agregarLinea("asistente", "Asistente", "probado");
    });
  });

  /* ---------- Prueba 4: factura con QR ---------- */

  var cajaFactura = $('[data-prueba="factura"]');
  var pieFactura = $(".factura-pie", cajaFactura);
  var qrTiquete = $("[data-qr]");

  $('[data-accion="factura"]', cajaFactura).addEventListener("click", function () {
    reiniciarAnimacion(pieFactura, "visible");
    qrTiquete.hidden = false;
    reiniciarAnimacion(qrTiquete, "visible");
    agregarLinea("factura", "Factura con QR", "impresa");
  });

  /* ---------- Ediciones ---------- */

  var selector = $(".selector");
  var tabla = $("#comparativa");
  var accionesEdicion = $$(".ediciones-accion a");

  function marcarEdicion(edicion) {
    selector.setAttribute("data-edicion", edicion);
    tabla.setAttribute("data-edicion", edicion);
    $$("button", selector).forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-edicion") === edicion ? "true" : "false");
    });
    accionesEdicion.forEach(function (a) {
      a.classList.toggle("activa", a.getAttribute("data-edicion") === edicion);
    });
  }

  marcarEdicion("pro");

  $$("button", selector).forEach(function (boton) {
    boton.addEventListener("click", function () {
      var edicion = boton.getAttribute("data-edicion");
      marcarEdicion(edicion);
      estado.edicion = edicion;
      $("[data-edicion-tq]", papel).textContent = nombresEdicion[edicion];
      actualizarMensajes();
    });
  });

  /* ---------- Cierre de caja ---------- */

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        impresora.classList.toggle("cerrada", entrada.isIntersecting);
      });
    }, { threshold: 0.4 });
    observador.observe($("#contacto"));
  }

  filtrar();
  contarLineas();
  actualizarMensajes();
})();
