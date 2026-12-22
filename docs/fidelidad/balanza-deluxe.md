# Balanza deluxe · medidas contra la referencia

Referencia de forma y medidas: la balanza granataria de triple brazo OHAUS Triple Beam 750-S0 (ficha 80774286_B y
manual P/N 3258-00 A, públicos; fuentes F1 y F2 de `plantilla/modelos/balanza/datos.json`). Solo forma, medidas,
partes y uso; el modelo lleva la marca **Amoxtli**, nunca la de la referencia (ni en la malla ni en lo impreso).

Medidas del modelo leídas de `plantilla/modelos/balanza/balanza-deluxe.glb` (mm).

| Parte | Referencia (ficha y manual) | Modelo | Qué pasa |
|---|---|---|---|
| Capacidad y lectura | 610 g × 0.1 g (2610 g con el juego de pesas 707-00) | leyenda «610 g × 0.1 g» en la base | Igual |
| Largo × alto | 451 × 161 (distribuidor; F1 da 457 × 229 para toda la serie) | 451 × 161 | Igual |
| Platillo | acero inoxidable, Ø 152 mm, con canto | Ø 152, inox claro, canto doblado | Igual |
| Brazo delantero | 0–10 g en 0.1 g, **sin muescas**, pesa corrediza | 100 divisiones (raya larga cada 1 g, media cada 0.5 g), números 0–10 | Igual |
| Brazo central | 0–500 g en muescas de 100 g, pesa de 500 g (3134-02) | 6 muescas numeradas 0–500 | Igual |
| Brazo trasero | 0–100 g en muescas de 10 g, pesa de 100 g (3135-21) | 11 muescas numeradas 0–100 | Igual |
| Brazos escalonados | el trasero más alto (F1: «notched and tiered beams») | recostados 20° hacia atrás, escalonados 10 mm | Igual |
| Pesas corredizas (jinetillos) | se corren con el dedo; en las vigas con muesca se asientan en ella | U invertida con cuña que entra en la muesca y placa índice con flecha | Igual |
| Indicador (fiel) | aguja al extremo derecho que se lee contra la marca de cero de la torre | aguja con punta de color frente a la placa de cero (raya larga y 4 cortas) | Igual |
| Ajuste de cero | perilla moleteada en el extremo izquierdo del brazo | perilla moleteada (moleteado de verdad en deluxe; dibujado en ligera y alta) que gira y avanza en su rosca | Igual |
| Amortiguación | magnética: aleta de aluminio entre imanes | aleta del brazo entre dos imanes en la ranura de la torre | Igual |
| Tara | no la trae (solo 710-T0 y 760-00) | sin tara | Igual |
| Pesas adicionales | se cuelgan de los pivotes del extremo derecho (accesorio aparte) | pivote a la vista, sin las pesas | Se queda: el guion no las usa |
| Cojinetes | 4 cuchillas con tapas | cuchilla del fulcro en sus horquillas y cuchilla de carga bajo el platillo | Igual |
| Colores | base y torre gris claro, platillo inox, bastidor de los brazos oscuro, brazos de aluminio con escala negra | (ver «Colores») | Ver abajo |
| Marca | placa de la marca al frente de la base | «Amoxtli» grabado al frente de la base | Cambia: marca propia |

## En la mesa (nada aparece de la nada)

Para pesar la sal o la arena de «Separar mezclas» (`frasco_sal`, `frasco_arena` en la unidad), la balanza llega con lo
que el alumno usa en el gesto de pesar:

- **Vidrio de reloj** Ø 75 mm, vacío, a la derecha del platillo; se pone en el platillo y se tara con las pesas.
- **Espátula** de acero con mango, acostada junto al vidrio.
- **Frasco de sal** con etiqueta «Cloruro de sodio · NaCl»: sólido blanco en montón disparejo con cristales cúbicos
  (`sal`, `sal_grano`), vidrio casi sin color (`vidrio_frasco`). La tapa y la boca llevan rosca de verdad; al abrirlo, la
  tapa va a la mesa con la rosca hacia arriba (girada 180° en x, con su pivote a 13.8 mm de la mesa).

Cada uno es un nodo propio sobre la mesa (z = 0, donde apoya la base), para tomarlo y llevarlo.

## Lo que se lee (lección del microscopio)

Las escalas de los tres brazos, los números, la flecha índice de cada jinetillo, la muesca donde se asienta, la marca de
cero y la leyenda son **de uso**: el alumno lee la masa. Van en los tres niveles y se comprueban dibujándolos desde los
`.glb` comprimidos de ligera, alta y deluxe (hoja de niveles). Toda capa delgada (rayas, números, placas índice) va en su
propio nodo o separada al menos 1.25 pasos de cuantización de la superficie en la que va.

## Colores

Solo en los tres niveles (`NIVEL` puesto); `balanza.glb` de la página conserva los suyos hasta que A cambie el manifiesto.

| Parte | Material | Color |
|---|---|---|
| Base, torre, poste del fiel, plato de la base | `gris_cuerpo` (cantos `gris_cuerpo_gastado`) | `C6C8C9` (cantos `E0E1E1`) |
| Bastidor de los brazos (placas, brazo de carga, aleta) y fiel | `bastidor_oscuro` | `3F4249` |
| Brazos | `aluminio_mate` con escala `grabado_negro` | `E9E7E0` / `1C1C21` |
| Platillo | `acero_inox` | `DBDBD8`, bandas de gris medio (`cv_bandas_*`): neutro, sin lavanda |
| Jinetes, espátula | `cromo_pulido` | `C3C4C8`, bandas del cromo del microscopio |
| Cuchillas, horquillas, mejillas, varilla, eje de la perilla | `metal_carro` | `95969C`, bandas de acero (sin mancha de sol) |
| Perilla de cero | `negro_mate` + `negro_mate_moleteado` (`cv_moleteado: 1`, metal en bandas) | `8D919B` en las crestas |
| Punta del fiel | `coral_interruptor` | el único acento: ahí se mira |
| Logo «amoxtli» | `grabado_gris_oscuro` | `55585F` (antes crema sobre arena: casi no se leía) |

## Niveles (`exportar-niveles.sh`, `npm run revisar:niveles`)

| Nivel | Triángulos | .glb | Qué cambia |
|---|---|---|---|
| ligera | 14 031 | 92 KB | torneados a 0.6 de sus lados; todas las letras y escalas de uso: escalas, números, flechas, cero, leyenda, marca y la etiqueta «Cloruro de sodio · NaCl» (el alumno lee qué pesa) |
| alta | 18 606 | 116 KB | lados de siempre |
| deluxe | 26 547 | 158 KB | torneados a 1.6; perilla de cero con moleteado de verdad (40 crestas, `negro_mate_moleteado`, `cv_moleteado: 1`) |

Mismos 16 nodos `balanza_*` (los 11 de la página, sin cambios de nombre ni pivote, más `balanza_vidrio_reloj`,
`balanza_espatula`, `balanza_frasco_sal` y su `balanza_frasco_tapa`). Extras para el tacto: en cada jinete
`cv_recorrido` (0.18 m en +x del brazo = el máximo), `cv_max_g` y `cv_paso_g` (100, 10 o 0 si corre libre); en el
brazo `cv_giro_max` (1.3°, los topes del fiel); en la perilla de cero `cv_avance_por_vuelta` (1 mm).

**Cuantización:** posiciones en 14 bits en los tres niveles (igual que el microscopio desde el 21 dic): el paso medido en
los .glb es 0.0283 mm. Con 12 bits sería ≈0.11 mm y las rayas de 0.22 mm del brazo de 10 g saldrían de ancho
disparejo. La capa más delgada (flecha negra sobre la placa índice del jinete) va a 0.08 mm = 2.8 pasos; rayas y
números a 0.12 mm = 4.2 pasos; la etiqueta del frasco a 0.3 mm del vidrio.

Hoja deluxe: [balanza-deluxe-hoja.webp](balanza-deluxe-hoja.webp) (19 cuadros; las escalas en tramos de ~65 mm, que
dan ~20 px por división de 0.1 g).

Hoja de niveles: [balanza-niveles-hoja-1.webp](balanza-niveles-hoja-1.webp) y [-2](balanza-niveles-hoja-2.webp)
(`INSTR=balanza bash plantilla/modelos/microscopio/fuentes/hoja-niveles.sh`): los 19 cuadros en ligera, alta y deluxe,
y luego lectura, los tres brazos, los tres jinetes, fiel, base y frasco otra vez, dibujados desde los .glb comprimidos.
