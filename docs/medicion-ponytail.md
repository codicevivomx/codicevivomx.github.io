# Medición ponytail

## Línea base

Últimas 5 sesiones de Claude Code en este repo (biblioteca-C), sin contar la sesión de la medición.
Fuente: `npx ccusage@latest session`, corrido el 2026-12-13. Fechas en UTC.

| # | Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---|---:|---:|---:|---:|---:|---|
| 1 | 4cc72be7 | 2026-12-13 | 430 | 248,715 | 949,674 | 40,831,266 | 30.11 | fable-5-2, opus-5-5 |
| 2 | 0d163b88 | 2026-12-12 | 4,398 | 1,986,392 | 9,066,918 | 405,102,746 | 194.69 | opus-5-5, fable-5-2, haiku-5-5 |
| 3 | b9d26fef | 2026-12-11 | 390 | 268,763 | 612,573 | 41,184,228 | 18.51 | opus-5-5 |
| 4 | cdb36407 | 2026-12-08 | 374 | 311,605 | 799,473 | 37,123,089 | 20.05 | opus-5-5 |
| 5 | 97455384 | 2026-12-07 | 670 | 857,330 | 3,179,134 | 49,960,249 | 82.20 | fable-5-2, opus-5-5 |
| | **Total** | | **6,262** | **3,672,805** | **14,607,772** | **574,201,578** | **345.56** | |
| | **Promedio** | | 1,252 | 734,561 | 2,921,554 | 114,840,316 | 69.11 | |

Nota: «Entrada» es solo la entrada sin caché; casi todo lo que entra al modelo llega como lectura de caché.

## Con Ponytail

Sesión con `/ponytail full` (encargo del 13 dic: gestos en el piloto, kit de toques y «Ver todo», bug del paso 7 del
mechero). Fuente: `npx ccusage@latest session`, al cierre del reporte (la sesión sigue abierta: puede subir un poco).

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| 61aff1fe | 2026-12-14 | 360 | 114,937 | 326,614 | 41,606,650 | 13.23 | opus-5-5 |

Contra el promedio de la línea base ($69.11, 734,561 de salida): 19 % del costo y 16 % de la salida. No es una
comparación pareja: cada sesión tuvo otro encargo y otro tamaño.

**Segunda ronda, misma sesión** (encargo del 14 dic: commit y merge de main, sonidos de la sala, lista de realismo). La
sesión 61aff1fe siguió abierta; el acumulado y lo que sumó esta ronda:

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| 61aff1fe (acumulado) | 2026-12-14 | 500 | 172,091 | 497,269 | 51,871,867 | 17.80 | opus-5-5 |
| 61aff1fe (solo ronda 2) | 2026-12-14 | 140 | 57,154 | 170,655 | 10,265,217 | 4.57 | opus-5-5 |

**Tercera ronda, misma sesión** (encargo del 14 dic: programar la lista de realismo con su prueba por paso y borrar
`mechero/sonidos.js`). La sesión 61aff1fe siguió abierta; el acumulado y lo que sumó esta ronda:

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| 61aff1fe (acumulado) | 2026-12-14 | 762 | 287,268 | 777,568 | 78,215,673 | 27.61 | opus-5-5 |
| 61aff1fe (solo ronda 3) | 2026-12-14 | 262 | 115,177 | 280,299 | 26,343,806 | 9.81 | opus-5-5 |

**Cuarta ronda, misma sesión** (encargo del 15 dic: manos holograma en mechero y piseta, manguera con detalle). La sesión
61aff1fe siguió abierta; el acumulado y lo que sumó esta ronda:

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| 61aff1fe (acumulado) | 2026-12-14 | 994 | 403,283 | 1,056,315 | 101,706,876 | 36.86 | opus-5-5 |
| 61aff1fe (solo ronda 4) | 2026-12-14 | 232 | 116,015 | 278,747 | 23,491,203 | 9.25 | opus-5-5 |

**Sesión nueva, e1289971** (encargo: manos holograma, ronda 2 —la mano sigue al dedo, cerillo a dos manos, tres estilos— y el
bug urgente del contorno rojo de la manguera). Fuente: `npx ccusage@latest session`, antes del último commit (la sesión
sigue abierta: puede subir un poco).

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| e1289971 | 2026-12-14 | 178 | 92,368 | 226,384 | 15,062,793 | 6.67 | opus-5-5 |

Contra el promedio de la línea base ($69.11, 734,561 de salida): 10 % del costo y 13 % de la salida.

**Segunda ronda, misma sesión** (encargo del 14 dic: bugs de la prueba de Gato en el mechero y calidad de la mano).
La sesión e1289971 siguió abierta. Abajo van el acumulado y lo que sumó esta ronda (el acumulado menos el registro
anterior). Fuente: `npx ccusage@latest session`, antes del último commit (puede subir un poco). Incluye que el disco se
llenó con los perfiles `cdp-*` de las suites y la búsqueda de la causa.

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| e1289971 (acumulado) | 2026-12-14 | 608 | 303,211 | 600,664 | 61,627,120 | 23.20 | opus-5-5 |
| e1289971 (solo ronda 2) | 2026-12-14 | 430 | 210,843 | 374,280 | 46,564,327 | 16.53 | opus-5-5 |

Contra el promedio de la línea base ($69.11 y 734,561 tokens de salida), esta ronda fue el 24 % del costo y el 29 % de
la salida.

**Tercera ronda, misma sesión** (encargo del 14 dic, 18:25: bugs del mechero —cerillo, alambre, collarín, avisos—, flama
nueva con shader y realismo ronda 2). Fuente: `npx ccusage@latest session`, antes de los últimos commits (puede subir un
poco). Incluye dos corridas perdidas: la marca del semáforo mal puesta hizo que mi propia prueba se tomara por otro carril.

| Sesión | Última actividad | Entrada | Salida | Escritura de caché | Lectura de caché | Costo (USD) | Modelos |
|---|---|---:|---:|---:|---:|---:|---|
| e1289971 (acumulado) | 2026-12-14 | 1,052 | 501,028 | 1,125,868 | 105,957,004 | 40.22 | opus-5-5 |
| e1289971 (solo ronda 3) | 2026-12-14 | 444 | 197,817 | 525,204 | 44,329,884 | 17.02 | opus-5-5 |

Contra el promedio de la línea base ($69.11 y 734,561 tokens de salida), esta ronda fue el 25 % del costo y el 27 % de
la salida.
