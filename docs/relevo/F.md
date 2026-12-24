# Relevo del carril F

Rama `diseno/pagina` · carpeta propia, puerto 8056 · fecha: 23 dic 2026.

## Qué quedó

1. **Interfaz 1.0.0** en `plantilla/interfaz/`: dirección B, «Tinta y vidrio», con esquinas redondeadas. Muestrario y página coinciden. Quien la adopte empieza por `docs/adoptar-interfaz.md`. La usa primero B y después A; F no toca sus archivos.
2. **Entradas que no se traban** (`pagina.js`: `ir`, `avisar`, `cruzar`, `regresar`). A los 1.5 s sale «Abriendo…» con «Volver»; sin internet, regresa y ofrece «Intentar de nuevo».
3. **Ventana de mañana, con profundidad**: tres imágenes modeladas en Blender que se recorren distinto con la cámara. El reloj marca la hora real. El atardecer solo sale al tocar la maqueta de Tenochtitlan y luego vuelve el día.
4. **Luz horneada** en pared, mesa, piso, repisa, cubierta y alféizar.
5. **Visita repetida**: se ve de inmediato una foto de la portada armada y el 3D la releva. Cada visita trae otro detalle. «Ver cómo se arma» la repite completa. Se guarda solo en el aparato.
6. **Lugar para la maqueta de G**, con tope de 3,000 triángulos: `docs/pagina/maqueta.md`.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Textos de la página | `plantilla/pagina/textos.js` |
| Cuarto, ventana y luz | `plantilla/pagina/cuarto.js` |
| Salón: qué se carga y cuánto dura el atardecer (`OCASO`) | `plantilla/pagina/salon.js` |
| Escena de Blender que hornea la luz | `plantilla/pagina/horno/` (leer `LEEME.md`) |
| Imágenes horneadas | `plantilla/pagina/horneado/` |
| Maqueta provisional y lector de la de G | `plantilla/pagina/templo.js`, `elenco.js` |
| Plan y razones | `docs/pagina/plan.md`, secciones 15 a 17 |

## Cómo trabajar

- Después de cambiar cualquier archivo de la página: `npm run armar -- ../pagina`. `armar:revisar` sin argumentos no la revisa.
- Si se mueve un objeto del salón, su sombra queda en el lugar viejo hasta volver a hornear.
- `FRENTE` y `SUPERFICIES` de `cuarto.js` deben ser iguales a los de `laboratorio.py`.
- Las medidas de cuadros por segundo están pospuestas: `docs/medidas-pendientes.md`.

## Cómo quedó probado

- Pasan `probar-salon`, `probar-pagina`, `probar-entradas`, `probar-maqueta`, `probar-ritmo` y `armar:revisar -- ../pagina`. GitHub no corre las de la página: no están en su lista.
- Cinco vueltas de ventana y luz, vistas a tamaño completo en 390, PC y proyector. Antes y después: `docs/pagina/ventana-y-luz.webp`.
- Salón: 117,357 triángulos; con la maqueta de G al tope, 119,217 de 120,000. Luz y ventana: 178 KB de 600.
- Visita repetida, en esta PC: la foto sale a los 42 ms y el 3D llega cerca de 1 s.

## Lo que no convence o falta

- **Rendimiento sin medir** con la luz nueva, y nada se ha visto en un celular de verdad.
- En PC los alumnos se ven cerca de 24 % más chicos: es el precio de que el estante quepa entero.
- Las sombras horneadas no siguen a los alumnos ni a las mantas que se quitan.
- El sol en la mesa se nota poco porque la resina es oscura.
- Las plantas del alféizar siguen con color plano; ya no hay triángulos de sobra para rehacerlas.
- Se quitó el matraz desenfocado del primer plano: con esta luz parecía una mancha.

## Qué sigue

1. B adopta la interfaz 1.0 y después A.
2. G entrega `templo.glb`; se conecta cambiando una línea de `elenco.js`.
3. Medir cuadros por segundo en un celular sencillo cuando Gato reabra las mediciones.
4. Que otro chat, que no hizo este trabajo, revise ventana y luz con su propia lista.
