# Método pieza por pieza (desde 29 nov 2026) — leer al empezar cualquier sesión del taller

> Desde el 3 dic 2026 este archivo vive en el repo (`docs/`) y es la fuente de verdad. Claude Code lo actualiza al
> cerrar cada pieza o zona. En claude.ai (proyecto) queda solo una copia de resumen.

## Por qué
El fin de semana del 28-29 nov se gastó casi todo el uso semanal de Pro: se trabajó sin rumbo fijo
(probar estilos sobre el taller completo, rehacer, volver a probar) y en un solo chat larguísimo.
Desde ahora: rumbo definido, una pieza a la vez y nada entra al taller sin aprobación.

## Estilo decidido (no se vuelve a discutir salvo que Gato lo pida)
- Look Ghibli en 3D = **render ilustrado (NPR) pintado**: 3 tonos con orilla de pincel, sombras de color
  saturadas, luz de borde cálida, grano de papel en lo mate, metal pintado (matcap), contorno de color solo en
  lo tocable, lo impreso siempre nítido. Ni fotorrealista (PBR) ni plano tipo vector.
- Formas «gorditas»: exagerar la forma, nunca los datos (regla de realismo).
- Follaje con tarjetas pintadas, masas de color, translucidez, ninguna hoja negra.
- Todo esto está en la skill `modelado-ghibli-blender` y en `plantilla/modelos/kit/` (rama taller/lote-2-8).

## Pipeline de aprobación
1. **Laboratorio** (`Documents\codice-blender\laboratorio\`, fuera del repo): Claude Code modela UNA pieza
   con la skill y el kit; capturas NPR desde la cámara del taller, a 400 px y grande, + lista de revisión.
   Script por pieza en `laboratorio\pruebas\prueba_npr_<pieza>.py`; funciones nuevas ahí, el kit no se toca sin
   preguntar.
2. **Gato aprueba** o pide cambios (todos los comentarios de una captura en un solo mensaje; máx. 3 vueltas).
3. **Integración por zona**: cuando todas las piezas de una zona están aprobadas, se meten juntas al taller
   con un solo rehorneado (~20 min). Luego claude.ai conecta la página y Gato revisa en su cel.
   docs/temas.md se marca en la integración, no antes.
- **Piezas grandes (piso, paredes, portón):** en el laboratorio van como muestra (p. ej. piso 2 × 2 m, un tramo
  de pared con ventana) con la luz de tarde del taller y una pieza aprobada encima como referencia de escala.

## Orden de piezas
1. Herramientas: cronómetro, computadora, altímetro — **las tres aprobadas (3 dic). Falta integrar la zona.**
2. Mesa de experimentos + diorama.
3. Objetos de la Entrada: bici, cubeta, escoba, maceta, tapete, calendario (bugambilia e hiedra aprobadas).
4. Muebles grandes: banco, anaqueles, tablero, pizarrón.
5. Cascarón: paredes, piso, portón, ventanas.
6. Exterior, biblioteca, lonas; al final Griseldo y Chikis.

## Estado al 3 dic
- Lote 2.10c **con push** en taller/lote-2-8 (730a4fc, d3428ed, 9e00c13). `css-prensa.txt` sin rastrear, no es de Code.
- Herramientas con la skill, aprobadas, en el laboratorio (sin repo ni commits):
  - Computadora: `pruebas\prueba_npr_computadora.py` (+ .blend en pruebas\computadora\). Héroe 9 504 tri,
    lejos 498 tri / 2 dc. Caja almohada gris pizarra oscuro (30343C), bisel metal pintado, botón central coral,
    correas `correas_familia()` (función compartida). Pantalla, UV, nodo y origen sin cambio. Reproducible al píxel.
  - Altímetro: `pruebas\prueba_npr_altimetro.py` (+ pruebas\altimetro\). Héroe 9 597 tri, lejos 648 tri / 2 dc.
    Bisel giratorio grueso con tazón interior (deja ver la banda roja 0-1), marcador coral en las 12, mismas correas.
    Carátula, `altimetro_aguja` (pivote) y origen sin cambio.
  - Pendiente al integrar: comprobar que las puntas de las correas (hasta 7 mm detrás de la caja) caben con la
    separación real del tablero.
- Capturas: `laboratorio\capturas\{cronometro,computadora,altimetro,lote-2-10c}\`.
- Página: falta revisar en el cel el follaje nuevo y la mancha de sol.
- Pesos a vigilar (encargo chico aparte): exterior.glb 430 KB, detalle-entrada.glb 580 KB (malla de viento sin
  cuantizar), mobiliario-luz.webp 332 KB (> 300).
- Siguiente: integración de la zona de herramientas (plan: sábado 5 dic con Max) → mesa de experimentos + diorama.

## Cómo trabajar para ahorrar uso
- **Una sesión nueva por fase o por zona**; este documento + `docs/fase2-arte.md` dan el contexto.
- En Claude Code, `/clear` entre tareas distintas.
- Mandar pocas capturas (la comparativa a 400 px basta para decidir; la grande solo si hay duda).
- Decisiones de rumbo primero en papel (2-3 líneas), luego producir.
- Al cerrar una pieza o zona, Claude Code actualiza «Estado» en este archivo (en el mismo commit de la integración).
