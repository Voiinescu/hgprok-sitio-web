"""Arma el bloque HTML de los 40 negocios (tiquetes de perfil) desde el catalogo del POS.

Uso:  python -X utf8 herramientas/generar-perfiles.py <ruta a CatalogoPerfilesNegocio.cs> > negocios.html
El .cs esta en el repositorio del POS: src/HGprok.Dominio/Negocios/CatalogoPerfilesNegocio.cs
El resultado se pega en index.html de la propuesta, dentro de la seccion #negocios.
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
    r'Definir\(TipoNegocio\.(\w+), CategoriaNegocio\.(\w+), "([^"]+)", UnidadMedida\.(\w+),\s*\[([^\]]*)\]',
    re.S,
)

perfiles = patron.findall(fuente)
if len(perfiles) != 40:
    sys.exit(f"Se esperaban 40 perfiles y hay {len(perfiles)}")

salida = []
numero = 0
for clave, ancla, titulo in familias:
    del_grupo = [p for p in perfiles if p[1] == clave]
    salida.append(f'<section class="familia" id="familia-{ancla}" aria-labelledby="titulo-{ancla}">')
    salida.append(f'  <h3 class="rotulo" id="titulo-{ancla}">{html.escape(titulo)} <span class="cuenta">{len(del_grupo):02d}</span></h3>')
    salida.append('  <ol class="menu-tablero">')
    for tipo, _, nombre, unidad, mods in del_grupo:
        numero += 1
        lista = [m.strip().removeprefix("Mod.") for m in mods.split(",") if m.strip()]
        if tipo in sin_recetas:
            lista = [m for m in lista if m != "Recetas"]
        faltan = [m for m in lista if m not in modulos]
        if faltan:
            sys.exit(f"Sin nombre para {faltan} en {tipo}")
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
