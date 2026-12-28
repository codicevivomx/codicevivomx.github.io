# Relevo · carril G (cierre del 27 dic 2026, turno de noche)

Historia completa: `docs/relevo/archivo/G.md` (no se lee al empezar). **Al volver, espera el encargo del coordinador nuevo.**

## Dónde
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-g`. **Rama:** `historia/estilos-3d`; último commit, el de esta hoja. Gato la sirve en su celular: no cambies de rama ahí ni dejes código sin probar.
- La sesión abre en `biblioteca-infografias`, de otro carril: no tocarla. Usa rutas absolutas.
- **R** = `D:\respaldo-amoxtli-G`: mis otras copias. **T** = `R\taller`: guiones y capturas, fuera del repositorio.

| Rama (todas subidas) | Carpeta | Commit | Estado |
|---|---|---|---|
| `prueba/molde-presentacion` | `R\presenta` | `daca0e5a` | Unida por D (`892580b6`) |
| `arreglo/dinamometro-flecha` | `R\flecha` | `671fa14a` | Unida por D |
| `arreglo/prensa-leer-360` | `R\prensa-360` | `986d1f6b` | Unida por D |
| `conectar/dinamometro` · `conectar/prensa-jeringas` | `R\conectar` · `R\conectar-prensa` | `f368d227` · `203d92e2` | Unidas por D. `turno.mjs` corre desde `R\conectar` |
| `piezas/la-sal` | `R\la-sal` | el último de la rama | La práctica. Sin unir: espera a Gato |
| `arreglo/prensa-noche` | `R\prensa-noche` | `270a8b77` | Flecha al sello, 18 de 18 a 360, 433 y 1366. Aprobada por Gato y unida por D a ronda-4 (`ffcd11aa`) |
| `prototipos/G-casa` | `R\casa` | `9dacd02d` | En pausa hasta el 26 feb 2027 |

**Sin subir, a propósito:** T (guiones, capturas y copias de otros carriles) y `R\prueba-rayas` (6 archivos cambiados de una prueba vieja; el arreglo bueno ya llegó por A). Nada de eso se borra sin permiso.

## Terminado
- **Presentación del instrumento** (`kit/pieza/presenta.js`): aprobada por Gato. Cada nombre cuenta su tiempo desde que se ve. Falta que Gato la juegue.
- Dinamómetro de cerca y flecha de lado (dinamómetro y prensa): aprobados.

## A medias
1. **«La sal que ya no se ve»**, meta 6 ene: construida y jugable de principio a fin. **Falta que Gato la juegue y apruebe los textos** (`docs/propuestas/la-sal/textos-para-gato.md`, en su rama). Tiempos, líneas y pedidos al molde: «Registro de la fábrica», en `docs/propuestas/practica-con-el-molde.md`.
   - **Con la mano azul se veía mal** (visto por D en `prueba/todo-junto`, `62b7946a`, a 433; comparado por G): no pinza la cucharadita ni la varilla, y el brazo cruza el frasco, el platillo y el vaso. Mis pruebas no lo notan. Todo lo que probé fue con la mano anterior. Causa probable, sin confirmar: `mano-personaje.js` toma todo cilindro por su eje, y aquí la cucharadita se toma del mango y la varilla de arriba (`manoPegada`, en `propio.js`). Comparación: `T\sal\mano-nueva\antes-y-nueva.png`.
   - **Lo que cambió después** (27 dic, 18:06, leído en el código, sin probar con la sal): en ronda-4 (`2f6bda97`) la mano azul solo sale donde una pieza la pide (`"modelo": "personaje"`), y la sal no la pide, así que ahí saldría la de siempre. Además, D arregló cómo toma lo delgado (`9c78ca3f`, `e3eb665b`), que era mi causa probable. Antes de pedirla para la sal hay que repetir la comparación.
2. **Después de la fábrica:** los gramos cortados del lado derecho del dinamómetro a 360.
3. **Prensa:** la flecha de los pasos 9 y 15 ya señala el sello; unida a ronda-4 el 27 dic. Dos dedos sí acercan, probado en los pasos 9 y 15; no probé empezar el gesto justo sobre una pieza.
4. **En espera:** vuelo y pulir Templo Mayor. Lista de archivos sin uso, en el archivo.

## Qué se probó
- **Chrome:** presentación, práctica completa a 360, 433, 1366 y 1920: TODO BIEN, consola limpia. A 360 sin tarjeta gráfica (unos 8 cuadros por segundo al jalar) salen los seis nombres.
- **Node, 26 dic:** las cuatro pruebas de la sal, TODO BIEN; `kit/sal.js` es igual en `8115bc71` y `db95a41f`.
- **La sal, 27 dic:** jugada completa con el dedo simulado a 360 (ligera), 433 y 1366 (alta) y 1920 (deluxe) sobre el código final (`05881062`): TODO BIEN, consola limpia, 69–75 s, capturas miradas. La sal, cuadro por cuadro a 433. Las nueve `revisar:*` y las cuatro de Node, en verde.
- **NO visto:** celular real, sonido con oído y movimiento en vivo; la sal sin tarjeta gráfica y en Safari; `probar-la-sal.mjs`, la prueba que escribe `pieza:nueva`; a 360 en ligera no se leen los números impresos chicos de la balanza ni la etiqueta del frasco (los suplen los números grandes); en el equipo lento, la foto de «Gancho» (solo su registro, 3.2 s).

## Decisiones de Gato vigentes
- **Fábrica:** abierta el 31 dic (margen, 3 ene) y probada el 6 ene. En Chrome pasa D; luego C, E y B; después G con «La sal». Turnos de menos de 10 minutos; si algo falla, se repite solo ese paso. En esas cinco piezas, solo arreglos.
- **La sal, orden:** echa la sal, equilibra y lee 8.0 g, pone su marca, revuelve, suelta, mira la aguja quieta y explica con sus palabras. «Cucharadita», no «cucharada». No decir la respuesta antes. El tiempo rápido se avisa en el paso. Dato sin fuente = supuesto, y no se le muestra al alumno.
- **Molde:** ninguna práctica pide usar un instrumento sin haberlo presentado.
- **En pausa hasta el 26 feb:** personajes, laboratorios oscuros, idea del mechero y casa. Blender, en pausa hasta que él avise. Templo Mayor: mejorar lo que hay, sin partes nuevas.
- Nadie borra archivos. Nadie une sin su sí, salvo lo ya aprobado a D. Sin subagentes ni créditos.
- Lo pesado: uno a la vez, con turno, 6 GB de memoria y más de 20 GB libres en C:.
- Reportes cortos: qué hago, qué recibí que no era mío, «DECISIÓN PARA GATO».

## Errores que ya costaron tiempo
- **Un `//` metido a media línea anuló el resto** y ni el lint ni la prueba lo vieron: solo la captura.
- **`npm run tipos` sin TypeScript instalado falla en silencio** si solo se mira la última línea. Hay que ver su código de salida.
- **Contar tiempo sin mirar la pantalla:** en equipos lentos los nombres no salían. Cuenta cuadros ya dibujados.
- **Frenar el procesador no imita la nube** (corrió a 61 cuadros): usa `SIN_GPU=1`.
- **Prueba en verde no es verse bien:** abre cada captura a tamaño completo. Medir la cámara tampoco prueba que la imagen cambió.
- **`volar.py` llenó la memoria** (22 GB): mide con 10 cuadros antes.
- **`revisar-lectura.mjs` abre Chrome:** va con turno.
- Tras unir, vuelve a armar; `armado/` no se arregla a mano.
- Los rótulos de `hoja.sh`, sin comas ni dos puntos, y las imágenes de la misma altura.

- **Una clave con punto suelta en la calibración no hace nada:** solo sirve en `mesa.calibra`. Mis pruebas pasaron dos días con los números viejos. Ahora salen de `la-sal.json` (`calibra.mjs`).
- **Una cosa de Ollin que recibe y suelta en el mismo cuadro** (la sal «en el aire») se queda con un resto de redondeo y Ollin la aparta: 8 de 108 casos, hasta 0.02 g perdidos. Ya no se usa esa parada; avisado a D.

## Comandos (Git Bash)
```
export NODE_OPTIONS="--import file:///D:/respaldo-amoxtli-G/taller/lugar/gancho.mjs --no-warnings"   # no hay node_modules
node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs <pieza>      # --revisar solo comprueba
L=/d/respaldo-amoxtli-G/taller/lugar
bash $L/con-turno.sh <marca> <salida.txt> <guion.sh>    # turno de Chrome, cede a D; en segundo plano
# guiones: probar-molde-360.sh · probar-molde-otros.sh · ver-presenta-lento.sh
bash $L/hoja.sh <salida.png> <img> <rótulo> …           # junta capturas
# en docs/propuestas/la-sal (K = file:///…/plantilla/interactivos/kit/ con sal.js):
node probar-molde.mjs K ; node probar-juntas.mjs K ; node probar-manos.mjs K ; node probar-textos.mjs ; node probar-granos.mjs
```

## Leer primero
1. `C:\Users\Gato\Documents\CLAUDE.md`
2. `docs/lecciones.md`
3. `docs/propuestas/practica-con-el-molde.md`
4. `docs/propuestas/la-sal/la-sal.json`
5. `docs/molde.md`, en `R\presenta` o en `integracion/ronda-4`
