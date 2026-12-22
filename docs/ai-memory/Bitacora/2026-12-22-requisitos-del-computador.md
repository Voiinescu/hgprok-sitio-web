# 2026-12-22: Requisitos del computador

Maikol noto que la competencia publica los requisitos del sistema. Se agregaron a la pregunta "En que computador
funciona" de la pagina de inicio, como requisitos de referencia.

## Que se midio

HGprok 0.1.4 instalado, abierto dos veces unos segundos con `--datos` en una carpeta temporal (base SQLite nueva), en un
equipo de 16 GB y 8 nucleos. No se tocaron los datos reales.

| Que | Resultado |
|---|---|
| POS instalado | 256 MB |
| PostgreSQL 18 instalado, con pgAdmin | 981 MB |
| Memoria del POS en la primera pantalla | 430 MB la primera vez y 322 MB la segunda; pico 438 MB |
| Memoria de PostgreSQL en reposo | 44 MB |
| Hasta ver la ventana | 28,1 s la primera vez (crea la base) y 6,4 s la segunda |

## Que no se probo

- Un equipo de 4 GB o sin SSD: los minimos de memoria y disco son estimaciones con margen (WEB-18).
- El consumo con ventas, muchos productos, impresora o el asistente en uso.

## Para tener en cuenta

- El instalador acepta Windows 10 desde 1809; el sitio pide 22H2 porque es el mas viejo con soporte normal de Avalonia.
- Windows 10 ya no tiene soporte normal; el extendido para personas va hasta el 2027-10-12. Por eso se recomienda el 11.
