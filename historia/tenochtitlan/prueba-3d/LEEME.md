# Prueba de concepto · el recinto sagrado en 3D con las vistas pintadas

**No es parte de la muestra.** Sirve para decidir si vale la pena un recorrido 3D en vivo hecho con las imágenes
pintadas proyectadas sobre la maqueta. Se abre con `index.html` (necesita servidor, como la página de historia).

## Qué es

La maqueta del recinto sagrado y su orilla (una caja de 567 × 483 m alrededor de la plataforma del recinto), sin
personas ni objetos sueltos, con la pintura de seis vistas proyectada desde la cámara de cada una:
`lugar-recinto`, `lugar-templo`, `templo` (frente), `aerea`, `zocalo-1519` y el primer cuadro del vuelo pintado
(la entrada poniente). El último cuadro del vuelo tiene la misma cámara que `templo`, así que no agrega superficie
y se dejó fuera.

En cada punto de la superficie gana la vista que lo ve más de frente y más de cerca, sin nada delante (según la
profundidad de la maqueta). Donde las dos mejores pesan casi lo mismo se mezclan, para difuminar la unión. Las orillas
de cada vista pesan menos, porque ahí la pintada no coincide al punto con la maqueta.

| Archivo | Qué es |
|---|---|
| `index.html`, `prueba-3d.js`, `prueba-3d.css` | La página: órbita libre, recorrido por las seis cámaras, «ver desde» cada vista, marcar en rojo lo sin pintar y cuadros por segundo. Usa three r187 del repo (`assets/js/vendor/three-r187/`). |
| `recinto.glb` | La malla (10 835 triángulos), comprimida con meshopt (gltfpack 1.3.0, con `-kv`: sin él quita las coordenadas de textura): 141 KB. |
| `suelo.webp`, `edificios.webp` | Las texturas horneadas, de 4096 × 4096: el suelo y los techos grandes (825 KB) y lo demás (573 KB). Van aparte para que el templo no pierda detalle frente a la plaza. |
| `*-falta.png` | Dónde no pintó ninguna vista (para «Marcar lo sin pintar»). |
| `reporte.json` | La medida de lo sin pintar y las cámaras sugeridas (abajo). |
| `vistas.json` | Las cámaras proyectadas. |
| `fuentes/preparar.mjs` → `fuentes/hornear.py` → `fuentes/armar.mjs` | Cómo se hace (abajo). |
| `fuentes/probar-3d.mjs` | Mide los cuadros por segundo con la GPU de la máquina. |

## Cómo se hace

Las pintadas originales (2688 × 1520) no están en el repo: viven en `Descargas\amoxtli-docs`.

```sh
T=<carpeta de trabajo fuera del repo>
node historia/tenochtitlan/prueba-3d/fuentes/preparar.mjs "$T"            # pintadas y profundidades en crudo, vistas.json
# Blender, con el semáforo (unos 3 min; no hace render, solo cuentas y rayos):
blender -b historia/tenochtitlan/maqueta.blend -P historia/tenochtitlan/prueba-3d/fuentes/hornear.py -- "$T"
node historia/tenochtitlan/prueba-3d/fuentes/armar.mjs "$T"               # WebP, meshopt y los JSON a esta carpeta
```

`TEXTURA=2048` antes de `preparar.mjs` hace texturas de 2048 (cuatro veces menos peso, la mitad de detalle).

## Resultado (17 dic 2026)

**Sin pintar: 11.4 % de la superficie que se puede ver desde fuera** (43 000 de 376 000 m²). «Se puede ver desde fuera»
quiere decir que desde ese punto sale al cielo al menos uno de 12 rayos; se midió con 150 000 puntos repartidos por área.

El promedio esconde lo importante: casi todo lo visible es plaza y techos, y eso está pintado. Las paredes, no:

| Lado al que mira la cara | Visible | Sin pintar |
|---|---|---|
| arriba (plaza, techos, plataformas) | 312 500 m² | 3.6 % |
| poniente | 15 300 m² | 6.6 % |
| sur | 17 700 m² | 2.8 % |
| **norte** | 16 300 m² | **97.7 %** |
| **oriente** | 14 200 m² | **99.7 %** |

Las seis vistas miran desde el poniente y el sur: los costados norte y oriente de todo (el Templo Mayor incluido, 49 %
sin pintar) no los ve ninguna. Además, el 16 % de lo pintado lo ve una sola vista, así que no hay con qué difuminar.

**Desde dónde convendría pintar más** (elegidas de una en una entre 48 cámaras de prueba, cada una sobre lo que dejan
las anteriores):

1. Alrededor del recinto, a 110 m de alto, **desde el nororiente** (pos 282.6, 185.5, 110 → mira −46.5, −4.5, 8; lente
   28 mm): cubre el **43 %** de lo sin pintar.
2. A 110 m, desde el norte: otro 7 %.
3. A 110 m, desde el suroriente: 4 %.
4. A 110 m, desde el norponiente: 2 %.
5. A 40 m, desde el sur: 2 %.

Con esas cinco quedaría sin pintar el 4.8 % de lo visible. El resto son rincones entre muros y patios.

**Cuadros por segundo (PC, 17 dic, 02:42):** 179 de media y 175 en el 1 % más lento, a 1920 × 1080, en 20 s de
recorrido (peor cuadro: 28 ms, al subir las texturas). Chrome con la GPU de la máquina (NVIDIA RTX 3060 Ti, Direct3D 11),
sin ventana, así que no está atado a los 60 Hz de una pantalla. Carga en 1.2 s desde disco; baja 2.7 MB con three.js.
10 837 triángulos y 3 llamadas de dibujo: el peso está en las texturas, no en la malla. En un cel o en una laptop sin
tarjeta de video no se midió.

## Lo que se nota al verla (capturas `docs/historia/capturas/prueba-3d-*.webp`)

- La plaza, los patios y las plataformas se ven bien: la textura cae en su lugar desde cualquier ángulo.
- La gente de las pintadas queda pintada en el suelo, como manchas planas: las figuras de la maqueta no se proyectan
  (en cada pintada están en otro lugar).
- **El Templo Mayor sale mal.** Visto desde la cámara del frente (la misma de la pintada `templo`) debería verse casi
  igual que la pintada, y no: las escalinatas salen rayadas y la capilla de Huitzilopochtli, gris (sin pintar).
  Parte de la causa es geométrica: desde esa cámara, a 33 m de alto, la mitad baja de las capillas queda detrás del
  borde de la plataforma de arriba, y lo mismo pasa (de 13 a 46 m delante) desde las otras cinco vistas. Que salga gris
  también lo que sí se ve de frente **no lo resolví**: las normales están bien (0 invertidas de 4 183 caras) y la
  profundidad coincide con la maqueta. Pistas: las capillas llevan una segunda cáscara de color encimada
  (`templo_mayor_capilla_sur_color`) que se pelea con la de abajo; y el atlas de «edificios» reparte 4096 × 4096 entre
  762 000 m², casi todo caras que no se ven (0.35 m por punto: una fachada de capilla queda en unos 34 × 17 puntos).
  Siguiente paso: hornear solo lo visible y con más resolución para el templo, y quitar las cáscaras duplicadas.
- Donde una pintada inventó algo que la maqueta no tiene (o al revés), la pintura cae sobre otra forma y se ve corrida.
  Pasa sobre todo en las orillas de los edificios vistos de lado.
- Lo que nadie pintó toma el color de lo pintado más cercano, y donde no hay nada cerca, un tono medio apagado.
  «Marcar lo sin pintar» lo pone en rojo.
