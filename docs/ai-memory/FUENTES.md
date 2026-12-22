# Fuentes

De donde sale cada dato del sitio. Esas piezas las hacen otros equipos: aqui no se inventan, se copian de su
boveda o de su codigo. Leido el 2026-12-20. Si una fuente cambia, se corrige el sitio.

Rutas relativas a cada repositorio. El POS es privado: quien no tenga acceso le pregunta a Hander.

## Del POS (Hander)

| Dato del sitio | Fuente | Que dice |
|---|---|---|
| Los 40 negocios y sus nombres | `src/HGprok.Dominio/Negocios/CatalogoPerfilesNegocio.cs` | Nombre de cada perfil, tal cual se ve en el POS (por ejemplo "Optica y consultorio", "Club, gimnasio y canchas") |
| Unidad de venta y modulos propios de cada negocio (tiquetes de perfil y portada, propuesta 1) | El mismo archivo, la lista de modulos de cada `Definir(...)`; la portada usa ademas `Cap.VentaPorPeso` y `Cap.TarifaPorHora` | Se genera con `herramientas/generar-perfiles.py <ruta del .cs>`. Nombres en lenguaje simple (por ejemplo `Series` = "Seriales e IMEI", `Pedidos` = "Preventa por rutas"). Se omite "Recetas" en peluqueria, tatuajes y floristeria porque ahi no se entiende como receta de cocina. Leido el 2026-12-20 |
| Impuestos de cada negocio (tiquete de la propuesta 2) | Las capacidades de cada `Definir(...)`: `ProductosExcluidosIva`, `ImpuestoConsumoRestaurante`, `ImpuestoLicores`, `ImpuestoSaludables`, `ImpuestoBolsaPlastica` | El tiquete pone IVA a todos y suma los que el perfil trae. Sale con `generar-perfiles.py ... indice` |
| Interruptores de cada negocio (propuesta 3) | La unidad y la lista de modulos de cada `Definir(...)`, igual que la propuesta 1 | Sale con `generar-perfiles.py ... cuadra`. El mini arqueo de "Cuida tu plata" ($ 250.000 / $ 248.000) es un ejemplo dicho como tal |
| Perfiles de la propuesta 4 | La unidad y la lista de modulos de cada `Definir(...)` | Sale con `generar-perfiles.py ... tirilla` |
| Bitacora encadenada con SHA-256 (demostracion de la propuesta 4) | `PROYECTO.md` del POS ("bitacora encadenada con SHA-256 que delata si alguien la altero") y `Productos/POSLaboratorio/Aplicacion/Auditoria.md` (cada registro con la huella del anterior; un caso de uso recorre la cadena) | La demo usa 4 registros de ejemplo y su propia formula (`huella = SHA-256(huella anterior + "|" + registro)`), no la del POS. Leido el 2026-12-20 |
| Que modulos del tablero se apagan por negocio  | Atributos `data-usa` de cada modulo en `index.html`, contra los `Mod.` y `Cap.` de cada perfil (y `Mercancia` = bajas y toma fisica, que el POS quita con `SinInventarioFisico`) | Mapeo hecho por Claude el 2026-12-20 entre los 50 textos del sitio y el catalogo. Los modulos sin `data-usa` son del nucleo y salen siempre encendidos. **Por revisar con quien conoce el POS** antes de elegir esta propuesta |
| Cifras de las pruebas (ventas, arqueo, asistente) | Ninguna: son de ejemplo | Marcadas "Ejemplo" o "Datos de ejemplo" en pantalla |
| Las siete familias y cuantos hay en cada una | `docs/ai-memory/Productos/POSLaboratorio/Dominio/Negocios.md` (`CategoriaNegocio`) | Viveres 8, comercio general 17, construccion 5, gastronomia 3, servicios 3, mayoristas 3, hospedajes 1 |
| Se adapta al negocio, sin internet, cuida la plata, ley colombiana, mensajes cortos | `docs/ai-memory/PROYECTO.md` | "Lo que lo hace distinto" |
| Modulos por grupo | `docs/ai-memory/ACTUAL.md` y `Productos/POSLaboratorio/Modulos.md` | Solo lo marcado como hecho |
| Catalogo inicial de mas de 9.800 productos | `docs/ai-memory/ACTUAL.md` (CAT-02) | 9.807 productos desde el 2026-12-04 |
| Balanzas CAS, Dibal, Mettler, Systel y genericas | `Bitacora/2026-12-02-modulos-premium-y-colombia.md` (HW-01) y HW-05 en `ACTUAL.md` | Marcas soportadas |
| Factura con QR al cobrar, PDF por WhatsApp o correo, tablet por la red | `ACTUAL.md` (LAB-73, HW-07, GAS-11) | Version 0.1.10 en adelante |
| Asistente local, sin internet | `DECISIONES.md` (IA-02) | Motor propio, sin APIs de pago |
| Nube con copias cifradas y clave de recuperacion | `DECISIONES.md` ("La Nube es solo para la base de datos") | Cifrado en el equipo antes de salir |
| Ediciones Basica, Pro y Plus | `DECISIONES.md` (LIC-11, "Modulos premium y Colombia 2026") | Premium: IA, Nube, DIAN y facturacion electronica. Ninguno = Basica; alguno = Pro; los cuatro y mas de una caja = Plus. El sitio ya no nombra las ediciones: las muestra como agregados |
| DIAN "lista para conectar con tu proveedor" | `ACTUAL.md` (DIAN-11, DIAN-12) y `PENDIENTES.md` (DIAN-01) | Sale apagada de fabrica; falta elegir proveedor |
| Los 123 municipios de Boyaca (letrero de Nosotros) | `src/HGprok.Dominio/Dian/MunicipiosDane.Datos.cs` | Codigos que empiezan por 15. Los cuatro con soporte los dio Maikol el 2026-12-22; Tame es de Arauca y Paz de Ariporo de Casanare |
| Los modulos del manual, sus pasos y consejos | `src/HGprok.Aplicacion/Asistente/ManualDeModulos.cs` y nombres de `CatalogoModulos.cs` | 59 fichas en "usted"; se pasan a "tu" con `herramientas/generar-manual.py`. DIAN y factura se escribieron aqui porque la ficha las da por conectadas |
| Atajos F2, F4, F6 y F8 | `src/HGprok.Laboratorio/Vistas/Modulos/VistaPuntoDeVenta.axaml` | Buscar, cantidad, pesar y cobrar |
| Licencia, vencimiento y responsabilidad en los terminos | `herramientas/Instalador/Contrato.txt` | Al vencer queda en solo consulta |
| Funciona en Windows | `ACTUAL.md` (DAT-14) | Instalador de Windows con Inno Setup |
| Requisitos del computador (preguntas) | `herramientas/Instalador/HGprok.iss` (64 bits, desde 10.0.17763), `VentanaPrincipal.axaml` (minimo 1024x700), pantallas probadas en `DECISIONES.md`, soporte de Avalonia y .NET 10, y medicion propia del 2026-12-22 | La memoria (4 y 8 GB) y el disco (3 y 10 GB) son estimaciones con margen, no pruebas en un equipo modesto (WEB-18). Medidas en [[Bitacora/2026-12-22-requisitos-del-computador]] |
| Los cuatro videos, sus titulos y duraciones | `Bitacora/2026-12-19-videos-promocionales.md` (MKT-01) | 93 s, 95 s, 98 s y 53 s; trato de "tu"; Bre-B fuera |
| Color de acento `#3a6ea5` y emblema | `src/HGprok.Laboratorio/Temas/Tokens/Colores.axaml` e `Imagenes/emblema.png` | - |

## Del Panel (Maikol y Doncan)

| Dato del sitio | Fuente | Que dice |
|---|---|---|
| Politica de datos | `docs/ai-memory/Coordinacion/2026-12-15-politica-datos-piloto-borrador.md` | Borrador sin revision legal: que guarda el panel, que no, donde, cuanto tiempo y derechos |
| Costo cero salvo el servidor | `CLAUDE.md` del Panel | Otro gasto lo decide el equipo |

## Del Gestor de Licencias (Isa y Jhoel)

Nada todavia. Falta lo que guarda el Gestor para la politica de datos (WEB-07) y confirmar las ediciones
(WEB-05).

## Lo que el sitio no dice a proposito

| No dice | Por que |
|---|---|
| Bre-B y pagos con QR | Plantilla sin verificar (bitacora de videos del POS) |
| Datafono | Sin probar a mano |
| Que la DIAN ya transmite | No hay proveedor (DIAN-01) |
| Antifraude por cajero | Existe (ANT-01) pero sin probar a mano; se habla de "cuida tu plata" en general |
