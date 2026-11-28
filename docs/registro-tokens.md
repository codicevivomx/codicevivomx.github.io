# Registro de tokens

Antes y después de cada tarea en Claude Code, corre `/usage` y anota los porcentajes.

| Fecha | Tarea | Modelo y esfuerzo | % sesión (antes→después) | % semana (antes→después) | ¿Salió bien? | Notas |
|---|---|---|---|---|---|---|
| 2026-10-24 | Línea base | Opus 5.5 Medium | 0% | 3% | Sí | Arranque: 42.8k tokens (CLAUDE.md 365, skills 3.2k) |
| 2026-10-24 | Fase 1: figura prensa (Anatomy) | Opus 5.5 Medium | 19% → ? | 5% | 2026-10-24 | Fase 1: figura prensa (Anatomy) | Opus 5.5 Medium | 19% → 28% | 5% → 6% | Sí | 5 iteraciones, 5m18s, 28.9k output, 95% caché, ~$2.25 equiv. API, auditoría de geometría no corrida |
Video HyperFrames — inicio: sesión 38 %, semana 7 % · final: sesión 46 %, semana 8 % · costo: 8 % sesión, 1 % semana · 1 ronda de ajustes · 558 líneas · ~33 min
Aprendizaje: guion cerrado + plan antes de código + 1 solo snapshot = mitad de costo que la figura.
Commit + chat claude.ai largo: sesión 46 → 60 %, semana 8 → 9 %.
Aprendizaje: hacer /clear también antes del commit y no alargar los chats de claude.ai.
| Fase 2 · interactivo prensa v1 | inicio: no registrado | fin: sesión 70 %, semana 10 % | 1 construcción, 0 rondas | pausado, diseño por decidir |
| 2026-10-24 | Fase 2: rediseño estilo códice (prensa) | Opus 5.5 Medium | 6% → 29% | 11% → 13% | Sí | 2 rondas, +673 −145 líneas, 63.5k output, 98% caché, ~$3.13 equiv. API, 10m48s API / 1h43m total. Incluye sistema de estilo (se hace una vez) |
- 25-oct-2026 · Tarea 1: flujo nuevo + docs/temas.md + CLAUDE.md (claude.ai, 1 chat): 8 % sesión (42 → 50 %).
| 25-oct-2026 | principio-de-arquimedes · figura SVG + interactivo 2D (v1) | claude.ai | 6 → 23 % | 17 % | 1 ronda la figura; incluye depuración de npx serve y celular |
| 25-oct-2026 | principio-de-arquimedes · experimento 2.5D (moderna y fusión) | claude.ai | 23 → 32 % | 9 % | 2 rondas; costo único de crear el estilo 2.5D; chat ya muy largo |
| 26-oct-2026 | prensa · lámina Hero completa (exp. 2 y 3) | Claude Code | — | ≈ 22 % sesión (aprox.) · ≈ 3-4 % semana | contador compartido con claude.ai; /anatomy = 28 % del uso |
2026-10-26 · vigilante fps premium-hero · Claude Code (Opus 5.5) · 2 rondas de verificación, 1 captura · sesión: ⟨antes⟩ → 38 %, semana: ⟨antes⟩ → 52 % · $1.41, 4 min de API (19 min en total), 114 líneas añadidas / 9 quitadas
2026-10-27 · fix 3D premium-hero (bucle no se reactivaba) · Claude Code (Opus 5.5) · 1 ronda, 1 captura en Chrome · sesión: 10 → 16 %, semana: 54 → 55 % · $1.08, 2 min de API (19 min en total)
31-oct-2026 · prensa-hidraulica · lámina 2.5D+ (dibujo Anatomy + página fusión), claude.ai, Opus 5.5 · sesión 11 → 30 % (19 %) · semana 3 → 4 % (1 %) · 213 KB · 1 ronda. Gasto extra por leer la skill y recuperar el JSON de un chat viejo.
tiro-parabolico · contenido (paso 1) · claude.ai · Opus 5.5 · sesión 61 → 67 % (6 %) · semana 7 → 7 % (<1 %) · 1 ronda
| 31-oct-2026 | tiro-parabolico | lámina 2.5D+ (partiendo del generador de la prensa) | claude.ai Opus 5.5 | 82 → 86 % (4 %) | 9 → 9 % (<1 %) | 1 ronda, 132 KB |
| 31-oct → 7-nov-2026 | leyes-de-newton-1 | lámina 2.5D+ (dibujo nuevo, partiendo del generador de tiro) + pantalla completa | claude.ai Opus 5.5 | inicio no anotado → ?? % | inicio no anotado → ?? % | 2 rondas, 151 KB + SVG fijo 68 KB. Incluye la guía de git, el merge de tiro y el tablero en el mismo chat. Aprendizaje: anotar el % antes del primer mensaje (paso 0). |
| leyes-de-newton-2 | lámina 2.5D+ | ? → 35 % sesión (inicio sin medir) | ? → 6 % semana | Opus 5.5 | 2 rondas (plan + ajustes) | 188 KB |
| leyes-de-newton-3 | lámina 2.5D+ | Opus 5.5 | sesión: ? → 90 % (no medido al inicio) | semana: ? → 10 % | 1 ronda, 246 KB |
principio-de-arquimedes · 2.5D+ (rehecho desde v2) · Opus 5.5
Sesión: 27 → 49 % (lámina, 22 %) · 49 → 83 % (ronda 1: agua realista y «máx», 34 %) · total 56 %
Semana: __ → __ %
Notas: JSON en formato viejo (11 campos nuevos), dibujo nuevo desde cero (vaso de derrame, probeta y balanza), modelo de nivel del agua.
| 15-nov-2026 | tanda física (9 láminas: conservacion-de-la-energia, ley-de-ohm, reflexion, refraccion, ondas, cantidad-de-movimiento, calor-y-temperatura, caida-libre, gravitacion-universal) | lámina 2.5D+ | claude.ai Opus 5.5 | sin medir | sin medir | hechas desde el celular, subidas en una sola rama |
5:03 PM
Session (5hr)
2%
Resets at 9:40 PM
Weekly (7 day)
69%
Resets Thu, Nov 19 at 2:00 PM
Weekly Fable
13%
Resets Thu, Nov 19 at 1:59 PM
Manage usage on claude.ai
Session (5hr)
71%
Resets at 2:40 AM
Weekly (7 day)
92%
Resets Thu, Nov 19 at 2:00 PM
Weekly Fable
56%

| 2026-11-22 → 26 | caida-libre «El salto»: 4 modelos 3D (avioneta, paracaidista, tándem, paracaídas) + lámina taller → versión cine (9 tomas, mesa por estaciones, herramientas renderizadas, registrador de cinta, cotas) | Claude Code · Opus 5.5 | sin medir | sin medir | Sí | 7 rondas de ajustes con capturas; modelos con meshopt (657 → 175 KB); 178 fps escritorio / ~124 emulación de celular |

## Taller · lote 2.9 «KTX2» (28-nov-2026): peso y memoria de video de las texturas

Descarga en KB (archivo). Memoria de video estimada en MB con mipmaps (× 4/3): webp se sube sin comprimir (RGBA8,
4 B/px); UASTC se transcodifica a ASTC 4×4 o BC7 (1 B/px); ETC1S a BC7 en escritorio (1 B/px) / ETC2 RGB en celular
(0.5 B/px). Verificado en Chrome de escritorio: las 15 cargan como BC7.

| Archivo | Tamaño | KTX2 | Antes KB (webp) | Después KB (ktx2) | Antes MB video | Después MB video |
|---|---|---|---:|---:|---:|---:|
| `garaje-luz` | 2048×2048 | UASTC + zstd | 173 | 2883 | 21.3 | 5.3 |
| `mobiliario-luz` | 2048×2048 | UASTC + zstd | 284 | 3088 | 21.3 | 5.3 |
| `lonas-luz` | 1024×1024 | UASTC + zstd | 50 | 827 | 5.3 | 1.3 |
| `herramientas-luz` | 512×512 | UASTC + zstd | 39 | 231 | 1.3 | 0.3 |
| `rincon-mesa-luz` | 1024×1024 | UASTC + zstd | 85 | 857 | 5.3 | 1.3 |
| `mesa-detalle-luz` | 2048×2048 | UASTC + zstd | 210 | 3286 | 21.3 | 5.3 |
| `detalle-entrada-luz` | 1792×1792 | UASTC + zstd | 293 | 2459 | 16.3 | 4.1 |
| `detalle-herramientas-luz` | 2048×2048 | UASTC + zstd | 291 | 3417 | 21.3 | 5.3 |
| `detalle-pizarron-luz` | 2048×2048 | UASTC + zstd | 256 | 3273 | 21.3 | 5.3 |
| `detalle-biblioteca-luz` | 2048×2048 | UASTC + zstd | 278 | 2767 | 21.3 | 5.3 |
| `detalle-proximamente-luz` | 2048×2048 | UASTC + zstd | 180 | 2798 | 21.3 | 5.3 |
| `detalle-madera` | 512×512 | ETC1S | 9 | 33 | 1.3 | 0.3 / 0.2 |
| `detalle-concreto` | 512×512 | ETC1S | 20 | 57 | 1.3 | 0.3 / 0.2 |
| `detalle-metal` | 512×512 | ETC1S | 3 | 18 | 1.3 | 0.3 / 0.2 |
| `entorno` | 1024×512 | ETC1S | 28 | 75 | 2.7 | 0.7 / 0.3 |
| **Total** | | | **2201** | **26070** | **184.3** | **46.1** / 45.3 |

Lectura: la memoria de video baja 4× (184 → 46 MB), pero la descarga de las luces sube ~12× (UASTC ronda 8 bits/px
y zstd comprime poco el ruido del horneado). Al abrir el garaje (garaje + mobiliario + lonas + herramientas + rincón)
serían ~7.7 MB en lugar de ~630 KB. RDO (λ 1) solo quita 20 % y deja escalones; opciones para decidir: luces a
1024 px en KTX2 (¼ del peso), ETC1S en las luces lejanas, o KTX2 solo en los paquetes de cerca.
**KTX2 en pausa: se activa si la memoria pasa de ~250 MB o hay recargas en celulares.** Los `.ktx2` no se suben
(`*.ktx2` en `.gitignore`); se regeneran con `plantilla/modelos/taller/fuentes/a-ktx2.sh`.
Consumo de la sesión: sin medir.
