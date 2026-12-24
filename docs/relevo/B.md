# Relevo · carril B · «Entrar a la célula», etapa 1 (24 dic 2026)

**Quién soy:** chat B. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`. Todo desde la raíz de esa carpeta. Sin main, sin force, sin PR.
- **Interfaz:** rama `unidades/lo-vivo-motores`.
- **Prototipo:** rama `unidades/entrar-celula`, que sale de la anterior.

## Encargo grande de la mañana (24 dic): manda este
Está en `C:\Users\Gato\Documents\amoxtli-reunion\ENCARGO.md`; las reglas, en `C:\Users\Gato\Documents\CLAUDE.md`. Gato duerme: no esperar respuestas.
Subir con `[skip ci]`; no mirar corridas ni arreglar rojos de GitHub. Sin subagentes. Una marca aquí por paso:
1. [x] Etapa 1 de «Entrar a la célula» vista y subida en `unidades/entrar-celula`. Capturas y clips enviados. No empezar la etapa 2 sin su sí.
2. [x] Propuestas en `docs/propuestas/`: paramecio, Clasifica, Vacunas y El canal (una página cada una).
3. [x] Prototipo de El canal, rama nueva `prototipos/b-el-canal`, carpeta `plantilla/interactivos/el-canal/`: de la orilla a entrar al agua, 20 segundos, y la sorpresa. Seis vueltas vistas y corregidas; subido.
   Cómo está hecho: `canal.js` lleva el tiempo y el dedo; `escena.js`, el lugar; `sombras.js`, el agua y la luz; `ajolote.js`, el animal; `datos.js`, las fuentes. Al cruzar la superficie se pintan
   la orilla y el fondo a la vez, con la raya del agua en medio (`pinta` en `escena.js`). Pruebas: `probar-canal`, `captura-canal` y `grabar-canal`, en `pruebas/`. **Detenido: Gato lo prueba.**
4. [x] Reunión: `B.md` y `RESUMEN.md` escritos.

## Encargo anterior, que sigue valiendo (Gato, 24 dic)
A Gato le encantó «Entrar a la célula»: es la referencia de atractivo para todo Amoxtli. **No es la aprobación final.** Antes de seguir, leer
`C:\Users\Gato\Documents\CLAUDE.md` (reglas para todos). Permiso: solo `unidades/entrar-celula`; sin PR, sin main, sin forzar.
- **Etapa 1** (movimiento, la sal que se ve caer afuera, textos propuestos y fluidez): hecha y subida. **Detenido: Gato la prueba.**
- **Etapa 2, solo con su sí:** los seis motores (Ollin para el agua, Maitl para enfoque y gota, Tlahcuilo para niveles, Caquiztli para los tres momentos,
  Tlamatini con una predicción antes de la sal, Amatl para guardar lo que vio; si uno no aplica, la razón); cierre con la vida real (por qué un pepino
  con sal suelta agua, con fuente); y las fuentes de lo que está por verificar.
- **No cambiar** el viaje por el lente, la foto real ni el dibujo de la célula: es lo que le encantó.
- Los textos nuevos son propuesta de Gato, sin aprobar.

## Hecho
1. **Interfaz 1.0** (`docs/adoptar-interfaz.md`, de F) en la unidad, la célula, el paramecio, Clasifica y Vacunas. Completa: HTML, piezas, íconos, imágenes y
   textos. Una instrucción por pantalla y un solo botón con acento.
2. **Célula:** `sub-celula-vegetal/index.html` abre la versión final (`c/`). El prototipo café está en `sub-celula-vegetal/archivo/`.
3. **«El canal»:** las tres decisiones de Gato están en `docs/el-canal.md`.
4. **Clasifica:** con el árbol completo, cuatro botones ensanchaban la página y «Comparar» no respondía al toque. Corregido: «Separar» sale solo con
   una rama elegida. Era lo que tenía roja la corrida #360.
5. **Prototipo «Entrar a la célula»:** `plantilla/interactivos/entrar-celula/`. No reemplaza a la célula actual hasta que Gato lo apruebe.

## Decisiones de Gato sobre «El canal» (hechos solo los primeros 20 segundos)
1. Al quitar un eslabón se muestra la red, lo medido y lo que no se sabe. Sin poblaciones ni porcentajes inventados. Lo que se quita desaparece de la
   escena y se nota quién pierde comida o refugio.
2. Un canal de hoy, con filtro, en una chinampa que protege ajolotes. No se ve Tenochtitlan al fondo: se conecta por la chinampa.
3. Carbono y nitrógeno, en una actividad aparte.

## Decisiones vigentes
- Nada en crema, beige, papel, café, sepia ni morado de interfaz. El morado de las células es el color de la muestra.
- No tocar `plantilla/interactivos/kit/`, el microscopio ni archivos de otros carriles. Lo que falte va en «Pedidos» de `docs/carriles/B.md`.
- No borrar archivos sin OK de Gato. Repo público: sin datos personales, sin el nombre de la escuela, solo muestras.
- Dato sin fuente = «verificar». Las piezas no se marcan en `docs/temas.md` hasta integrar.
- Mediciones pospuestas: van en `docs/medidas-pendientes.md` y se reporta «rendimiento sin medir».
- Semáforo: una ficha por chat, turnos de 10 minutos, solo lo que cambió. Suites completas, en GitHub.

## Cómo está hecho el prototipo
- `entrar.js`: el viaje, los gestos y las dos escenas. `aparato.js`: el microscopio de A (nivel ligera) con un ocular propio. `campo.js`: la foto real con enfoque;
  la usan el lente y el plano de la foto, y por eso el cambio de escena no se nota. `celula3d.js` y `sombreadores.js`: la célula. `moverse.js`: cómo se mueve el ojo sin cruzar nada. `datos.js`: contornos, tamaños y fuentes.
- El volumen lo da `sub-celula-vegetal/comun/osmosis.js`. `celula3d.js` busca la forma que tiene ese volumen: no hay animación grabada.
- El agua de afuera (la gota y el baño azul) se pinta dentro del sombreador de la pared: sin triángulos nuevos. Hasta dónde llega lo da la concentración de `osmosis.js`.
- Pruebas: `captura-entrar` (cada momento), `probar-entrar` (el viaje con toques reales), `probar-movimiento` (300 gestos al azar), `grabar-entrar` (clips) y
  `medir-entrar` (qué momento y qué capa cuestan más), todas en `pruebas/`. `probar-moverse` corre en node, sin turno.

## Pruebas
- Prototipo: el viaje completo con toques reales a 360, 390 y 412, todo bien (24 dic). Visto a tamaño completo en 390, 1366 y 1920.
- Clasifica a 390: árbol, arranque y guía, todo bien (24 dic). Vacunas a 390: arranque, agentes, brote y balanza, todo bien; su guía solo corre en GitHub.
- Las suites completas corren en GitHub con `unidades/lo-vivo-motores`. Revisar la corrida del último commit. Lo rojo de separación es de C; `f-pagina` y `f-salon`, de F.

## Falta
- **Gato:** probar la etapa 1 en su celular y decir si sigue la etapa 2.
- **Célula:** Ollin espera a D (pedido 15); Maitl, a que sirva para una mesa 2D (A).
- **Paramecio:** 0 de 6 motores. Nadie lo ha encargado.

## Sin probar
«El canal» y la célula en un celular de verdad, sonido con el oído y proyector de verdad. Rendimiento sin medir en todo.

## Errores que ya costaron tiempo
- Un botón de más ensancha la página en el celular y los toques caen en otro lado: revisar el ancho en cada estado, no solo al abrir.
- Un `armado/` viejo de cualquier pieza detiene las suites de Clasifica y Vacunas: correr `npm run armar` después de tocar un `.js`.
- La marca del turno debe nombrar solo mis pruebas (`probar-motores`, `captura-clasifica`). `captura-` a secas alcanza las de otros.
- `gh` no está instalado: usar `npm run -s github`, y `-- --detalle <trabajo>` para un fallo. Pocas consultas: el cupo es de todos.
- En esta PC no hay `python`: los guiones `.py` se corren con `uv run`.
- Las piezas con interfaz 1.0 enlazan `../../interfaz/`: el servidor de prueba debe servir desde `plantilla/`.
- Las capturas `plantilla/biblioteca/capturas/piloto-*` sin seguimiento no son mías: no agregarlas.

## Comandos (desde la raíz)
- Sin turno: `npm run revisar:motores`, `revisar:sonido`, `revisar:duenos`, `revisar:ajustes`, `armar:revisar`, `tipos`, `lint`.
- Con Chrome: `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`; `--estado` muestra la fila.

## Qué leer
Esta hoja, `docs/lecciones.md` y la última nota de `docs/carriles/B.md`. Para «El canal», `docs/el-canal.md`.

## Siguiente paso exacto
Esperar a Gato en dos cosas: la etapa 1 de la célula (con su sí, etapa 2, empezando por los seis motores) y si «El canal» sigue después de los 20 segundos.
