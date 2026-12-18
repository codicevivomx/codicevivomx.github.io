# Zona de prueba: barrio al oriente del recinto

Sirve para mejorar la maqueta antes de pintar. Higgsfield pinta encima de lo que la maqueta le da, y antes las casas eran cajas vacías sin techo.

- **Zona:** lo que ve la cámara `zona-prueba-oriente`, desde el oriente a 45 m de altura, hasta las casas de los nobles. Se define en `datos.json → zona_prueba_oriente`, que se arma en `fuentes/construir-datos.mjs`.
- **Constructor:** `barrio_detalle()` en `maqueta.py`.
- **Catálogo y fuentes:** `../arquitectura.md`.

## Qué cambia

En las manzanas cuyo centro cae en la zona se quitan las casas, bardas, puertas y jacales del patrón, y se pone esto:

- **Casas comunes:** un cercado con entrada a la calle y patio. Adentro, de 1 a 3 casas sueltas de una pieza, cada una con puerta hacia el patio, techo de paja (a dos o a cuatro aguas) o azotea encalada con pretil. Cuanto más cerca del centro, más azoteas.
- **Extras de los solares:** algunos tienen temazcal (5 × 2.98 m, con hornillo), altar en el patio o gente.
- **Nobles:** cuatro crujías de azotea sobre plataforma, entrada a la calle y árboles en el patio.
- **Chinampas:** un jacal de paja en el solar en lugar de la caja gris, a veces un temazcal o un árbol, y canoas en el canal de 4 m.
- **Templo del barrio:** dos cuerpos, escalinata al poniente y adoratorio con techo de paja, en una plaza.
- **Embarcaderos:** uno al final de cada calle, en la orilla de las chinampas: un muelle de piedra con escalones y dos canoas.

No cambian las calles, los canales, los puentes ni el sorteo del resto de la ciudad.

**Pasada de realismo (18 dic, regla para toda la ciudad):** casas de distintos tamaños, giradas o despegadas de la barda; cercados distintos, dobles o vacíos (huerta); patios irregulares; más azoteas al centro y más paja a las orillas; jacales fuera de fila y ahuejotes variables en las chinampas; personas, ollas, metates, comales, leña y canoas marcadas en la guía; y, a menos de 300 m de una parada del recorrido, muros con grosor, puertas abiertas, escalones, aleros y vigas. El detalle está en `../arquitectura.md` y las imágenes de antes y después en `comparar.html` y `../revision/`.

**Gris:** lo que no tiene forma con fuente (templo del barrio, altares, embarcaderos, nobles, árboles, canoas y gente).

## Archivos

| Qué | Dónde |
|---|---|
| a) Guías para pintar: `color.png`, `guia.png`, `mascara.png`, `bordes.png`, `profundidad.png` e `info.json` (con lo que no se debe inventar) | `../referencias/nuevas/zona-prueba-oriente/` |
| b) Render de Blender con aspecto pintado (sin IA) | `img/pintado-maqueta.webp` |
| Paleta sacada de la vista aérea pintada | `paleta-aerea.json` |
| Comparación (antes, maqueta nueva, guías y pintado) | `comparar.html` |
| Cámara y avisos para quien pinte | `vista.json` |

## Cómo se regenera

Desde `historia/tenochtitlan/`, con el semáforo (`turno.mjs`):

```
node fuentes/construir-datos.mjs
blender -b -P maqueta.py -- --solo=ninguna --guardar=zona-prueba/zona.blend --extra=zona-prueba/vista.json
blender -b zona-prueba/zona.blend -P zona-prueba/pintado.py -- --antes=<color.png de la maqueta de antes>
```

Qué hace cada comando:

- `construir-datos.mjs`: arma la zona en `datos.json`.
- El primer `blender`: guarda `zona.blend` (no se sube) y deja las guías.
- El segundo `blender`: hace el render pintado y las copias `.webp` de las guías.

`--guardar=` hace que `maqueta.blend` no se toque.

## El render pintado

- **Paleta:**
  - Para cada tipo de la máscara de la vista aérea, toma la mediana del color pintado en `pagina/img/aerea-pintada-1920.webp`, lejos de las orillas.
  - Los tipos que la aérea no tiene (techo de paja, azotea, patio, cimiento, temazcal, altar, embarcadero) salen de esos colores con una regla que está escrita en `paleta-aerea.json`.
- **Materiales:** toon pintado del kit (`plantilla/modelos/kit/npr.py`): pincel, papel y sombras de color, con aplanado en muros y suelos.
- **Luz:** sol de tarde y cielo frío (`kit/luz.py`), con biseles en las casas de la zona.
- **Árboles:** los ahuejotes que ve la cámara son tarjetas pintadas (`kit/follaje.py`), no cajas.
