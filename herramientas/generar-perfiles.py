"""Arma el bloque HTML de los 40 negocios (tiquetes de perfil) desde el catalogo del POS.

Uso:  python -X utf8 herramientas/generar-perfiles.py <ruta a CatalogoPerfilesNegocio.cs> [tablero|indice] > negocios.html
El .cs esta en el repositorio del POS: src/HGprok.Dominio/Negocios/CatalogoPerfilesNegocio.cs
  tablero (por defecto): propuesta 1, se pega en la seccion #negocios.
  indice: propuesta 2, se pega en la portada (#inicio). Cada negocio es un enlace de WhatsApp con sus datos
          en atributos data-* (unidad, modulos, impuestos y claves del POS) que lee js/caja.js.
  cuadra: propuesta 3, se pega en la seccion #negocios. Cada negocio es un <details> con sus interruptores
          (unidad y modulos) y un enlace de WhatsApp con su nombre.
  tirilla: propuesta 4, se pega en la seccion #negocios. Cada familia es un subtotal <details> y cada negocio
          un renglon numerado que enlaza a WhatsApp, con su unidad y modulos en data-* para js/tirilla.js.
"""
import re
import sys
import html

fuente = open(sys.argv[1], encoding="utf-8").read()

familias = [
    ("ViveresYAlimentacion", "viveres", "Víveres y alimentación"),
    ("ComercioGeneral", "comercio", "Comercio general"),
    ("ConstruccionFerreteriaVehiculos", "construccion", "Construcción, ferretería y vehículos"),
    ("GastronomiaYEntretenimiento", "gastronomia", "Gastronomía y entretenimiento"),
    ("ServiciosDeMostrador", "servicios", "Servicios de mostrador"),
    ("MayoristasYDistribuidores", "mayoristas", "Mayoristas y distribuidores"),
    ("Hospedajes", "hospedajes", "Hospedajes"),
]

modulos = {
    "ListasPrecios": "Listas de precios", "Domicilios": "Domicilios", "Fidelizacion": "Puntos de fidelización",
    "Combos": "Combos", "Lotes": "Lotes y vencimientos", "Cartera": "Fiado y cartera",
    "Recaudos": "Recaudos de terceros", "Mesas": "Mesas", "Comandas": "Comandas", "Recetas": "Recetas",
    "Produccion": "Producción", "Apartados": "Apartados", "Cotizaciones": "Cotizaciones",
    "Bonos": "Bonos y vales", "FormulaMedica": "Fórmula médica", "Variantes": "Tallas y colores",
    "Comisiones": "Comisiones", "Series": "Seriales e IMEI", "Garantias": "Garantías",
    "OrdenesServicio": "Órdenes de servicio", "Citas": "Citas", "HistorialClinico": "Historial clínico",
    "Compraventa": "Compraventa", "Empenos": "Empeños", "Membresias": "Membresías y pensiones",
    "Referencias": "Referencias y aplicaciones", "Despachos": "Despachos", "Alquileres": "Alquiler de equipos",
    "Tintometria": "Mezclas de pintura", "Parqueadero": "Parqueadero", "Reservas": "Reservas",
    "Habitaciones": "Habitaciones", "Consentimientos": "Consentimientos", "Pedidos": "Preventa por rutas",
    "Envases": "Envases por cliente",
}

unidades = {
    "Unidad": "unidad", "Kilogramo": "kilo", "Par": "par", "Ramo": "ramo", "Galon": "galón",
    "Servicio": "servicio", "Hora": "hora", "Bulto": "bulto", "Plato": "plato", "Sesion": "sesión",
    "Caja": "caja", "Noche": "noche",
}

sin_recetas = {"PeluqueriaBarberiaSalonBelleza", "EstudioTatuajes", "Floristeria"}

patron = re.compile(
    r'Definir\(TipoNegocio\.(\w+), CategoriaNegocio\.(\w+), "([^"]+)", UnidadMedida\.(\w+),\s*\[([^\]]*)\],\s*\[([^\]]*)\]',
    re.S,
)

impuestos = [
    ("ProductosExcluidosIva", "Productos excluidos de IVA"),
    ("ImpuestoConsumoRestaurante", "Impuesto al consumo"),
    ("ImpuestoLicores", "Impuesto a los licores"),
    ("ImpuestoSaludables", "Impuestos saludables"),
    ("ImpuestoBolsaPlastica", "Impuesto a la bolsa plástica"),
]

formato = sys.argv[2] if len(sys.argv) > 2 else "tablero"
if formato not in ("tablero", "indice", "cuadra", "tirilla"):
    sys.exit("Formato desconocido: usa tablero, indice, cuadra o tirilla")

perfiles = patron.findall(fuente)
if len(perfiles) != 40:
    sys.exit(f"Se esperaban 40 perfiles y hay {len(perfiles)}")

def lista_modulos(tipo, mods):
    lista = [m.strip().removeprefix("Mod.") for m in mods.split(",") if m.strip()]
    if tipo in sin_recetas:
        lista = [m for m in lista if m != "Recetas"]
    faltan = [m for m in lista if m not in modulos]
    if faltan:
        sys.exit(f"Sin nombre para {faltan} en {tipo}")
    return lista


def indice():
    from urllib.parse import quote
    salida = []
    for clave, ancla, titulo in familias:
        del_grupo = [p for p in perfiles if p[1] == clave]
        salida.append(f'<section class="familia" id="fam-{ancla}" data-familia="{ancla}" aria-labelledby="t-{ancla}">')
        salida.append(f'  <h3 id="t-{ancla}">{html.escape(titulo)} <span class="cuenta">{len(del_grupo)}</span></h3>')
        salida.append('  <ul class="negocios">')
        for tipo, _, nombre, unidad, mods, caps in del_grupo:
            lista = lista_modulos(tipo, mods)
            capacidades = [c.strip().removeprefix("Cap.") for c in caps.split(",") if c.strip()]
            if tipo in sin_recetas:
                capacidades = [c for c in capacidades if c != "RecetaEscandallo"]
            claves = list(lista) + capacidades
            if "SinInventarioFisico" not in capacidades:
                claves.append("Mercancia")
            tasas = ["IVA"] + [t for c, t in impuestos if c in capacidades]
            texto = quote(f"Hola, mi negocio es: {nombre}. Quiero saber más de HGprok", safe="")
            salida.append(
                f'    <li><a class="negocio" href="https://wa.me/<numero>?text={texto}" rel="noopener"'
                f' data-unidad="{unidades[unidad]}"'
                f' data-modulos="{html.escape("|".join(modulos[m] for m in lista))}"'
                f' data-impuestos="{html.escape("|".join(tasas))}"'
                f' data-claves="{" ".join(claves)}">{html.escape(nombre)}</a></li>')
        salida.append('  </ul>')
        salida.append('</section>')
    print("\n".join(salida))


def cuadra():
    from urllib.parse import quote
    salida = []
    for clave, ancla, titulo in familias:
        del_grupo = [p for p in perfiles if p[1] == clave]
        salida.append(f'<section class="cuadra" id="cuadra-{ancla}" aria-labelledby="c-{ancla}">')
        salida.append(f'  <h3 class="cuadra-nombre" id="c-{ancla}">{html.escape(titulo)} <span class="cuenta">{len(del_grupo)}</span></h3>')
        salida.append('  <ul class="rotulos">')
        for tipo, _, nombre, unidad, mods, _caps in del_grupo:
            lista = lista_modulos(tipo, mods)
            texto = quote(f"Hola, mi negocio es: {nombre}. Quiero saber más de HGprok", safe="")
            minuscula = nombre[0].lower() + nombre[1:]
            salida.append('    <li><details class="rotulo-negocio" name="negocio">')
            salida.append(f'      <summary><span class="rn-nombre">{html.escape(nombre)}</span></summary>')
            salida.append('      <div class="ficha">')
            salida.append(f'        <p class="ficha-titulo">Esto se enciende para tu {html.escape(minuscula)}</p>')
            salida.append('        <ul class="interruptores">')
            salida.append(f'          <li>Venta por {unidades[unidad]}</li>')
            for m in lista:
                salida.append(f'          <li>{modulos[m]}</li>')
            salida.append('        </ul>')
            salida.append('        <p class="ficha-base">Además: caja, inventario, clientes, compras y reportes.</p>')
            salida.append(f'        <a class="boton boton-wa" href="https://wa.me/<numero>?text={texto}" rel="noopener" data-negocio="{html.escape(nombre)}">Escríbenos: mi negocio es {html.escape(minuscula)}</a>')
            salida.append('      </div>')
            salida.append('    </details></li>')
        salida.append('  </ul>')
        salida.append('</section>')
    print("\n".join(salida))


def tirilla():
    from urllib.parse import quote
    salida = []
    n = 0
    for clave, ancla, titulo in familias:
        del_grupo = [p for p in perfiles if p[1] == clave]
        salida.append(f'<details class="subtotal" id="sub-{ancla}">')
        salida.append(f'  <summary><span class="st-nombre">{html.escape(titulo)}</span><span class="st-puntos" aria-hidden="true"></span><span class="st-cuenta">{len(del_grupo):02d}</span></summary>')
        salida.append('  <ol class="renglones">')
        for tipo, _, nombre, unidad, mods, _caps in del_grupo:
            n += 1
            lista = lista_modulos(tipo, mods)
            texto = quote(f"Hola, mi negocio es: {nombre}. Quiero saber más de HGprok", safe="")
            salida.append(
                f'    <li><a class="negocio" href="https://wa.me/<numero>?text={texto}" rel="noopener"'
                f' data-unidad="{unidades[unidad]}"'
                f' data-modulos="{html.escape("|".join(modulos[m] for m in lista))}">'
                f'<span class="ng-num">{n:02d}</span><span class="ng-nombre">{html.escape(nombre)}</span></a></li>')
        salida.append('  </ol>')
        salida.append('</details>')
    print("\n".join(salida))


if formato == "indice":
    indice()
    sys.exit(0)

if formato == "cuadra":
    cuadra()
    sys.exit(0)

if formato == "tirilla":
    tirilla()
    sys.exit(0)

salida = []
numero = 0
for clave, ancla, titulo in familias:
    del_grupo = [p for p in perfiles if p[1] == clave]
    salida.append(f'<section class="familia" id="familia-{ancla}" aria-labelledby="titulo-{ancla}">')
    salida.append(f'  <h3 class="rotulo" id="titulo-{ancla}">{html.escape(titulo)} <span class="cuenta">{len(del_grupo):02d}</span></h3>')
    salida.append('  <ol class="menu-tablero">')
    for tipo, _, nombre, unidad, mods, _caps in del_grupo:
        numero += 1
        lista = lista_modulos(tipo, mods)
        salida.append('    <li><details>')
        salida.append(f'      <summary><span class="nombre">{html.escape(nombre)}</span><span class="guia" aria-hidden="true"></span><span class="num">{numero:02d}</span></summary>')
        salida.append('      <div class="mini-tiquete">')
        salida.append(f'        <p class="mt-titulo">Perfil · {html.escape(nombre)}</p>')
        salida.append(f'        <p class="mt-dato"><span>Vende por</span><span>{unidades[unidad]}</span></p>')
        salida.append('        <ul>')
        for m in lista:
            salida.append(f'          <li>{modulos[m]}</li>')
        salida.append('        </ul>')
        salida.append('        <p class="mt-pie">+ caja, inventario, clientes, compras y reportes</p>')
        salida.append('      </div>')
        salida.append('    </details></li>')
    salida.append('  </ol>')
    salida.append('</section>')

print("\n".join(salida))
