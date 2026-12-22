"""Arma los módulos de manual.html desde las fichas del asistente del POS.

Uso:
  python herramientas/generar-manual.py <ManualDeModulos.cs> <CatalogoModulos.cs> manual.html

Reemplaza lo que hay entre <!-- modulos --> y <!-- /modulos -->. El POS habla de "usted" y el sitio de "tú":
la conversión sale de PALABRAS y FRASES. Si el POS agrega una ficha, el programa avisa las palabras que falta
revisar. DIAN, facturación electrónica y asistente van escritos aquí, porque la ficha del POS da por hecha la
conexión con la DIAN y el sitio no la promete.
"""
import html
import re
import sys

GRUPOS = [
    ("vender", "Vender", "PuntoDeVenta Cotizaciones Apartados ListasPrecios Combos Domicilios Despachos Comisiones Empenos Compraventa"),
    ("caja", "Caja y cobros", "Caja Cartera Bonos Recaudos"),
    ("inventario", "Inventario y compras", "Inventario Compras Proveedores TomaFisica Bajas Lotes Variantes Series Referencias Produccion"),
    ("clientes", "Clientes", "Clientes Fidelizacion Membresias Garantias HistorialClinico FormulaMedica Consentimientos"),
    ("restaurantes", "Restaurantes", "Mesas Comandas Recetas"),
    ("servicios", "Servicios", "Citas OrdenesServicio Tintometria Alquileres"),
    ("hospedaje", "Hospedaje y parqueadero", "Habitaciones Reservas Parqueadero"),
    ("mayoristas", "Mayoristas", "Pedidos Envases"),
    ("numeros", "Números", "Reportes Ganancias Contabilidad Dian"),
    ("administrar", "Administrar", "Usuarios Registros DatosNegocio Administracion Mensajeria InteligenciaArtificial Nube Actualizaciones PagoSuscripcion VerificacionSistema Diseno"),
]

PROPIAS = {
    "Dian": ("DIAN y facturación electrónica", [],
             "HGprok arma la factura electrónica y la deja lista para conectar con tu proveedor. Viene apagada de fábrica.",
             ["Elige tu proveedor tecnológico de facturación.", "Escríbenos y revisamos la conexión para tu caso.",
              "Mientras tanto, vende normal: el tiquete sale igual."],
             ["Revisa con tu contador si tu negocio está obligado a facturar electrónicamente."]),
    "InteligenciaArtificial": ("Asistente", ["ia", "inteligencia artificial", "chat"],
             "Responde con los datos de tu negocio, te avisa de lo raro y te explica cada módulo.",
             ["Escríbele como le hablarías a una persona.", "Pregunta por ventas, productos, clientes o caja.",
              "Pídele un reporte por correo."],
             ["Pregúntale cada mañana cómo va el negocio.", "Revisa las alertas que te muestra."]),
}
SIN_FICHA = {"FacturacionElectronica"}

FRASES = [
    ("Guarda a sus clientes", "Guarda a tus clientes"), ("Guarda sus productos", "Guarda tus productos"),
    ("sin él no sé cuánto le deja", "sin él no se sabe cuánto te deja"),
    ("pregúnteme por las alertas de cajeros", "pregúntale al asistente por las alertas de cajeros"),
    ("Pregúnteme: ¿quién me debe?", "Pregúntale al asistente: ¿quién me debe?"),
    ("Expórtelo o pídamelo por correo", "Expórtalo o pídeselo al asistente por correo"),
    ("También me puede preguntar: ¿cuánto vendí este mes?", "También le puedes preguntar al asistente: ¿cuánto vendí este mes?"),
    ("Pídame reportes y se los envío", "Pídele reportes al asistente y él los envía"),
    ("Le dice cuánto le deja", "Te dice cuánto te deja"), ("para saber cuánto le deja", "para saber cuánto te deja"),
    ("le sugiere qué pedir", "te sugiere qué pedir"), ("lo que le deben sus clientes", "lo que te deben tus clientes"),
    ("Guarda a quienes le venden mercancía y lo que les debe", "Guarda a quienes te venden mercancía y lo que les debes"),
    ("Cuando les pague", "Cuando les pagues"), ("para que le avise", "para que te avise"),
    ("Le permite", "Te permite"), ("Le ayuda", "Te ayuda"), ("Le avisa", "Te avisa"),
    ("lo que le indique", "lo que te indique"), ("Da puntos a sus clientes", "Da puntos a tus clientes"),
    ("aparte de sus ventas", "aparte de tus ventas"), ("tiene envases suyos", "tiene envases tuyos"),
    ("sin perder sus datos", "sin perder tus datos"), ("una copia de su información", "una copia de tu información"),
    ("el estado de su licencia", "el estado de tu licencia"), ("Elija su nube", "Elige tu nube"),
    ("no quedarse sin vender", "no quedarte sin vender"), ("a quién le compra", "a quién le compras"),
    ("cuántos números le quedan", "cuántos números te quedan"), ("Dé a los cajeros", "Dales a los cajeros"),
    ("que vende.", "que vendes."), ("Registra lo que fabrica", "Registra lo que fabricas"),
    ("lo que quiere configurar", "lo que quieres configurar"), ("cuánto produjo", "cuánto produjiste"),
    ("así sabe quién", "así sabes quién"), ("Si ve muchas", "Si ves muchas"),
    ("Pregúnteles", "Pregúntales"), ("Cuénteles", "Cuéntales"),
]

PALABRAS = dict(p.split(":") for p in """
Escanee:Escanea busque:busca Busque:Busca búsquelo:búscalo búsquela:búscala Cambie:Cambia Pulse:Pulsa pulse:pulsa elija:elige Elija:Elige
confirme:confirma Confirme:Confirma siga:sigue Siga:Sigue Abra:Abre abra:abre Use:Usa use:usa Úsela:Úsala escriba:escribe Escriba:Escribe
Registre:Registra registre:registra regístrelo:regístralo Cuente:Cuenta cuente:cuenta Anote:Anota revíselo:revísalo Revíselo:Revísalo
Ponga:Pon ponga:pon Guarde:Guarda guarde:guarda Guárdela:Guárdala Guárdelo:Guárdalo Haga:Haz haga:haz corrija:corrige Pida:Pide pida:pide
cree:crea Cree:Crea Desactive:Desactiva Entre:Entra entre:entra Revise:Revisa revise:revisa Cargue:Carga cargue:carga Filtre:Filtra mire:mira
Mire:Mira Pague:Paga Compare:Compara Agregue:Agrega Agréguelo:Agrégalo Actualice:Actualiza envíela:envíala conviértala:conviértela
conviértalo:conviértelo Llame:Llama Asígnela:Asígnala pase:pases Cobre:Cobra cobre:cobra Venda:Vende venda:vende avise:avisa Avise:Avisa
Asigne:Asigna marque:marca Marque:Marca Márquelo:Márcalo Confirme:Confirma Cuadre:Cuadra Configure:Configura Inicie:Inicia Cierre:Cierra
cierre:cierra Empiece:Empieza Entregue:Entrega entregue:entrega entréguelo:entrégalo Imprima:Imprime Despache:Despacha Organícelos:Organízalos
Arme:Arma Exporte:Exporta Envíe:Envía Ordene:Ordena Tenga:Ten Active:Activa Pruebe:Prueba pruebe:prueba Renueve:Renueva Produzca:Produce
Recuerde:Recuerda Liquide:Liquida Llene:Llena conéctela:conéctala Compre:Compra Alquile:Alquila
""".split())

# Lo que la lista de palabras cambia de más: subjuntivos, preposiciones y la persona de la que se habla.
REPASO = [
    ("para que te avisa", "para que te avise"), ("precios entra proveedores", "precios entre proveedores"),
    ("cada vendedor por lo que vendes", "cada vendedor por lo que vende"), ("lo elige con Cliente", "lo eliges con Cliente"),
    ("No crea el mismo", "No crees el mismo"), ("pagos de servicios y recargas a nombre", "pagos a nombre"),
    ("Cierra de caja", "Cierre de caja"),
]
CIERRE_SUSTANTIVO = re.compile(r"\b(al|el|del|de) cierra\b")


def a_tu(texto):
    for usted, tu in FRASES:
        texto = texto.replace(usted, tu)
    texto = re.sub(r"[A-Za-zÁÉÍÓÚÑáéíóúñ]+", lambda m: PALABRAS.get(m.group(), m.group()), texto)
    texto = CIERRE_SUSTANTIVO.sub(lambda m: m.group(1) + " cierre", texto)
    for de_mas, bien in REPASO:
        texto = texto.replace(de_mas, bien)
    return texto


def textos(bloque):
    return re.findall(r'"((?:[^"\\]|\\.)*)"', bloque)


def fichas(fuente):
    patron = re.compile(r'Ficha\(Modulo\.(\w+), \[(.*?)\],\s*"((?:[^"\\]|\\.)*)",\s*\[(.*?)\],\s*\[(.*?)\],\s*Modulo\.', re.S)
    return {m[1]: (textos(m[2]), a_tu(m[3]), [a_tu(t) for t in textos(m[4])], [a_tu(t) for t in textos(m[5])]) for m in patron.finditer(fuente)}


def principal():
    manual, catalogo, destino = sys.argv[1:4]
    datos = fichas(open(manual, encoding="utf-8").read())
    nombres = dict(re.findall(r'Modulo\.(\w+), "([^"]+)"', open(catalogo, encoding="utf-8").read()))
    usados, partes = set(SIN_FICHA), []
    for ancla, titulo, lista in GRUPOS:
        partes.append(f'      <section class="capitulo" id="{ancla}" aria-labelledby="c-{ancla}">\n        <h2 id="c-{ancla}">{titulo}</h2>')
        for clave in lista.split():
            usados.add(clave)
            if clave in PROPIAS:
                nombre, otros, que, pasos, consejos = PROPIAS[clave]
            else:
                otros, que, pasos, consejos = datos[clave]
                nombre = nombres[clave]
            e = html.escape
            partes.append(
                f'        <details class="ficha" data-busca="{e(" ".join(otros))}">\n'
                f'          <summary><b>{e(nombre)}</b> <span>{e(que)}</span></summary>\n'
                f'          <ol>{"".join(f"<li>{e(p)}</li>" for p in pasos)}</ol>\n'
                f'          <div class="consejo"><strong>Consejo</strong>{"".join(f"<p>{e(c)}</p>" for c in consejos)}</div>\n'
                f'        </details>')
        partes.append("      </section>")
    faltan = sorted(set(datos) - usados)
    if faltan:
        print("Fichas del POS que no están en ningún grupo:", ", ".join(faltan))
    pagina = open(destino, encoding="utf-8").read()
    nueva = re.sub(r"(<!-- modulos -->).*?(\s*<!-- /modulos -->)", lambda m: m[1] + "\n" + "\n".join(partes) + m[2], pagina, flags=re.S)
    open(destino, "w", encoding="utf-8", newline="\n").write(nueva)
    print(f"{sum(p.count('<details') for p in partes)} módulos en {destino}")


if __name__ == "__main__":
    principal()
