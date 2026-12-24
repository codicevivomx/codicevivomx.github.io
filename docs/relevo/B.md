# Relevo · carril B · interfaz 1.0 y «Entrar a la célula» (24 dic 2026, madrugada)

**Quién soy:** chat B. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`. Todo desde la raíz de esa carpeta. Sin main, sin force, sin PR.
- **Interfaz:** rama `unidades/lo-vivo-motores`.
- **Prototipo:** rama `unidades/entrar-celula`, que sale de la anterior.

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
  la usan el lente y el plano de la foto, y por eso el cambio de escena no se nota. `celula3d.js` y `sombreadores.js`: la célula. `datos.js`: contornos, tamaños y fuentes.
- El volumen lo da `sub-celula-vegetal/comun/osmosis.js`. `celula3d.js` busca la forma que tiene ese volumen: no hay animación grabada.
- Pruebas: `pruebas/captura-entrar.mjs` (cada momento, a tamaño completo) y `pruebas/probar-entrar.mjs` (el viaje con toques reales).

## Pruebas
- Prototipo: el viaje completo con toques reales a 360, 390 y 412, todo bien (24 dic). Visto a tamaño completo en 390, 1366 y 1920.
- Clasifica a 390: árbol, arranque y guía, todo bien (24 dic). Vacunas a 390: arranque, agentes, brote y balanza, todo bien; su guía solo corre en GitHub.
- Las suites completas corren en GitHub con `unidades/lo-vivo-motores`. Revisar la corrida del último commit. Lo rojo de separación es de C; `f-pagina` y `f-salon`, de F.

## Falta
- **Gato:** ver el prototipo y decir si sigue.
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
Esperar la opinión de Gato sobre `plantilla/interactivos/entrar-celula/`. Si lo aprueba, decidir con él cómo entra en la célula actual.
