# Relevo · carril B · la fábrica (24 dic 2026)

**Quién soy:** chat B. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`. Todo desde la raíz de esa carpeta. Sin main, sin force, sin PR.

## Encargo vigente: `amoxtli-reunion\FABRICA.md` manda en el orden
Detalle en `ENCARGO-TARDE.md`, `PERSONAJES.md` y `JUGABILIDAD.md` (punto 5: la luz). Una marca por paso; cada pieza en su rama.

| # | Paso | Rama | Estado |
|---|---|---|---|
| 1 | Efecto de la sal: hilos y remolinos, dos versiones, clip y ocho cuadros | `unidades/entrar-celula` | Versión final hecha; falta verla grabada y subirla. La etapa 2 espera a Gato |
| 2 | Conectar la célula vegetal | `conectar/sub-celula-vegetal` | Maitl y Ollin conectados. Pasa sin Chrome; falta la prueba corta a 433 |
| 3 | Conectar el paramecio | `conectar/sub-paramecio` | En curso |
| 4 | Conectar el estereoscopio | `conectar/estereoscopio` | Pendiente |
| 5 | Tres estilos del canal, misma vista | `prototipos/b-el-canal` | Plantas y estilos escritos, sin dibujar |

**Base:** `integracion/ronda-4` (`1e67b3c6`). D todavía no avisa «base lista»: cuando avise, se une aquí.
**Tlacuache y brasa:** en ninguna pieza de B.

## Qué hace cada motor en la célula vegetal
- **Maitl:** lleva los goteros y el papel de su lugar a la laminilla y de regreso; cada gotero solo cabe en su frasco, y el micrométrico cede un poco en su tope.
- **Ollin:** calcula el agua que entra y sale de cada célula (`comun/ollin-osmosis.js`). D lo revisa y lo pasa a `kit/ollin/`; entonces solo cambia la ruta.
- **Tlamatini:** el misterio y las dos predicciones. **Amatl:** el cuaderno. **Caquiztli:** gota, gotero, papel y guardar.
- **Tlahcuilo:** no aplica: la escena son imágenes ya calculadas, no un modelo 3D (`motores.json`).

## «Entrar a la célula»: lo que sigue valiendo (Gato, 24 dic)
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

## Decisiones de Gato sobre «El canal» (no programarlo todavía)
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
Celular de verdad, sonido con el oído y proyector de verdad. Rendimiento sin medir en todo.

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
Esperar lo que diga Gato de la etapa 1. Con su sí, empezar la etapa 2 por el punto 5 (los seis motores).
