# Relevo del carril C (cierre: 26 dic 2026)

Soy el chat C de Amoxtli: balanza, sal, mechero y separación. Responder en español de México, corto. El siguiente encargo llega del coordinador nuevo: **no empezar nada hasta recibirlo.** Lo viejo está en `archivo/C.md` (no leer al empezar).

## Al día (31 dic)

- **EL VIAJE DE LA MANO (31 dic), ENTREGADO A A:** rama `piezas/oficio-manos` = `33b034ac`, carpeta `biblioteca-C-pin`. Prueba `plantilla/modelos/manos/fuentes/viaje-mano.mjs` (`graba` con turno, `mide` sin Chrome, `prueba`); los viajes de cada pieza, en `viajes/`. Mide ida y regreso de la mano, la manga y lo que lleva; sale en rojo arriba de 0.8 mm.
  - **Resultado:** en el microscopio de A (`f06d7cb3`) fallan los diez viajes, también zurdos. Lista: `amoxtli-reunion\comodidad\C-viaje-de-la-mano.md`; registro y fotos en `c\viaje\`. Parche para A: `C-agarre-de-gota-y-papel.patch` (conecta `gotero` y `papel`); mejora mucho, pero sigue en rojo. La balanza también sale en rojo (mano en la piedra, 11.9 mm).
  - **Errores míos ya corregidos:** el «latigazo» del brazo no existía (la manga a más de 655 mm daba la vuelta al grabar). Y «ninguna postura pasa de 0.8 mm» era falso con lo delgado: `medir-recorrido.mjs` solo busca piel dentro del objeto.
  - **Me toca:** la postura `laminilla` (la laminilla entra 9.4 mm en los dedos). Cuando A corrija, grabar y medir otra vez.
  - **Sin comprobar:** tornillos, pinza y revólver fuera del ocular; otros tamaños, ligera y deluxe; otros caminos del dedo; cuánto del brazo contra la mesa se ve en pantalla; Moto real. Lo repetido (InstancedMesh, como los granos de sal) no se mide y lo avisa al grabar.

- **CABLE ENCHUFADO Y POSTURAS EN FOTO (28 dic, noche), ENTREGADO:** rama `piezas/oficio-manos` = `b4a81fba`. Gato eligió la b, caja gris claro. Los tres `.glb` están en `plantilla/modelos/microscopio/` (188.4, 269.8 y 504.4 KB, dentro del tope); la práctica no cambió. Detalle, estimados y los tres pasos de A (correr `cable-enchufado.mjs` en su rama, sombra, `esCable`; **no copiar mis `.glb`**: traen el frasco del aceite en z −0.120 y A lo movió a −0.165): «Quinta entrega» en `amoxtli-reunion\comodidad\C.md`; fotos en `c\quinta\`. Con esto se cierra lo que faltaba de la cuarta. **Falta:** que Gato le diga a A que lo ponga (A lo leyó y espera su sí), que D una y que Gato lo vea junto al frasco en su lugar nuevo. **Siguiente paso de C:** ninguno pendiente; esperar encargo.
- **OFICIO, CUARTA ENTREGA (28 dic, noche), detenida por Gato:** rama `piezas/oficio-manos` = `f41390f2`, carpeta `biblioteca-C-pin`, todo subido. Detalle, tabla y avisos para A, D y E: `amoxtli-reunion\comodidad\C.md`.
  - **Hecho:** pinza, gotero y papel medidos en todo su recorrido con las dos manos (peor, 0.47 mm). En el ocular, la izquierda lleva los dos tornillos, también para zurdos (0.73), y pasa de uno a otro con `OF.sigue` (0.42). Medidor nuevo: `medir-recorrido.mjs`. Pasaron en `6aa18060`: `medir-oficios`, `medir-posturas`, `oficios.mjs`, tipos, eslint y `armar:revisar`.
  - **Falta:** ver en foto las posturas nuevas; medir en malla alta el cambio de tornillo con la platina abajo y el carro a la izquierda (en ligera, 0.12). `f41390f2` solo cambia la página de muestra, las fotos y el medidor; no se le pasó eslint ni se abrió la página.
  - **Siguiente paso:** `CARRIL=C PUERTO=8023 SOLO=pinza,gotero,papel,muestra node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs foto-oficios "node plantilla/modelos/manos/fuentes/foto-oficios.mjs ../carril-C-pruebas/pin/oficios4"`, mirarlas, y `NIVEL=alta DE=micro` y `DE=macro` con `node medir-recorrido.mjs ocular`.
  - **De otros:** D y E toman mis tres datos de pinza, gotero y papel en `comodidad.json`; A conecta `OF.sigue(id, t, { gira, ocular: true })`. Aviso a A: fuera del ocular, la izquierda en el tornillo grande atraviesa el frasco del aceite hasta 8 mm.
- **OFICIO, TERCERA ENTREGA (28 dic, noche):** rama `piezas/oficio-manos`, carpeta `biblioteca-C-pin`. `ba3e3459` «desliza» · `251c87c7` tornillo chico con la izquierda en el ocular, también zurdos · `450e5654` pinza, gotero y papel · `e4089698` guiones del cable (solo propuesta). 46 medidas, ninguna pasa de 0.8 mm. Medidas, avisos para A, D, G y E y lo no comprobado: `amoxtli-reunion\comodidad\C.md`. **Falta:** que Gato escoja el cable (recomiendo b, enchufado), que A conecte (`ocular: true` en el tornillo chico; el gotero pasa a la izquierda) y que D una.
- **OFICIO DE CADA MANO (28 dic, tarde), ENTREGADO:** rama `piezas/oficio-manos` = `54a8edac`, carpeta `biblioteca-C-pin`. Tabla, medidas, avisos y lo no comprobado en `amoxtli-reunion\comodidad\C.md`; fotos en `comodidad\c\`. **Falta:** que A lo conecte en el microscopio, que D ponga `conOficio` en el molde y que Gato decida las dos manos del ocular (solo hay muestra: `manos/oficios.html?muestra`). El diafragma pasa por poco (0.79 de 0.8 mm).
- **PINTURA SUAVE (28 dic, noche):** rama `motores/pintura-suave`, carpeta `biblioteca-C-pin`, hasta `0882d1c9`. Los seis puntos de «Metal de siempre», hechos y subidos. Apagada en esa rama; A la prendió en el microscopio en `motores/ojos-y-manos` con `0eda025a`: **le falta tomar `0882d1c9`** (tubo del mechero más claro; el microscopio casi no cambia). Se ve con `?pintura=suave`, se apaga con `?pintura=antes`. Entrega y lo no comprobado: `amoxtli-reunion\pintura-suave\c\LEEME.md` (imágenes 8 y 9; las 1 a 7 son viejas). **Falta:** que Gato la vea en su Moto; las siete piezas en ligera y deluxe; la mano en movimiento; la raya negra de la mano en la lupa de deluxe. No tocar `demo.js`, `ojos.js`, mesa, fondo ni rayo.
- **REUNIÓN DEL 28 DIC:** mi archivo es `amoxtli-reunion\reunion-28dic\C.md`. Corregido: el mechero ya dice Amoxtli (`arreglo/reunion-c`, `f53485e2`, desde ronda-4; falta verlo en pantalla). **Me toca después:** bajar el peso del modelo del microscopio (ligera 206 KB de 190, alta 295 de 280; `npm run revisar:manifiesto`), devolver volumen a la mano del tornillo grande y aclarar el vidrio de la laminilla. Espera a Gato: bajar el blanco quemado de la base.
- **Posturas, tercera vuelta:** `piezas/posturas-mano` = `dd4c19df`: `girar_grande_der` (0.76 mm) y cápsula que se enfría en 14 s. A debe conectar `girar_grande_der` en `ojos.js` para zurdos.
- **Posturas de la mano, SUBIDAS (segunda vuelta):** `piezas/posturas-mano` = `e23fd98f`, carpeta `biblioteca-C-bal`. `girar_grande` (tornillo grande, solo con la izquierda, brazo desde abajo) ya no tapa a «girar»; manga nueva en alta y ligera; piñón y cremallera que engranan; cápsula «fría» a 25 °C (Gato dijo SÍ). Uso y límites en `docs/manos.md` de esa rama. Falta: que A conecte las posturas, coloque el bote (`ph/bote.js`) y escriba «esquema» en la ficha del piñón (`demo.js`); verlas en movimiento. Vistos sin tocar: el resorte del guante se ve disparejo de muy cerca con la muñeca doblada, y el atajo `DESDE=tela` de `captura-separacion.mjs` se atora a 390 (la guía completa pasa).

- **Noche del 27 dic, LISTA:** `arreglo/quimica-noche` = `627c404a`, subida; carpeta `biblioteca-C-bal`. Números propios en los json y las tres piezas jugadas en 360, 433, 1366 y 1920. Tabla por pieza, correcciones y pendientes en `docs/carriles/C-noche-27dic.md` de esa rama. Falta: que D la una y que Gato la juegue. A D: `RESBALA_ML`, tela por Ollin térmico y prensa. A E: avisos y tarjetas que tapan.
- **Botella de 1 L:** aprobada por Gato y unida a ronda-4 (`8c9bb6a3`, aviso de D). El coordinador repitió 76 de 76. No subir más a `piezas/botella`.
- **Estimados de la botella, sin fuente:** estrías de la tapa, rosca (no se dibuja) y grosor de pared. Masa 1030 g, «verificar». La ficha de la tapa solo se leyó en el buscador.
- **Anotado, sin tocar:** a 360, el aviso negro «Pesa más de 610 g…» tapa la tapa y el cuello de la botella en el platillo. Ya pasaba antes. Gato: se resuelve con la interfaz nueva de la balanza.
- **Fallas conocidas:** `arreglo/fallas-conocidas` = `4bed67af`, carpeta `biblioteca-C-sep`. Una quitada, 51 siguen; clasificación y comando para la nube en [C-fallas-conocidas.md](C-fallas-conocidas.md).
- **Tres corridas de `arreglo/fallas-conocidas`:** las lanza Gato desde la página de GitHub y avisa. No instalar `gh`, no usar la clave guardada, no mover la rama. Luego se quita solo lo que no salga en ninguna de las tres y tenga causa conocida.
- **Si Guíame se vuelve a atorar en separación,** es lo primero, en su propia rama (entrega de febrero).
- **«¿Por qué?» encima de «Brazos» (360 y 390):** `arreglo/separacion-por-que` = `f449ea45`, subida; carpeta `biblioteca-C-bal`. Gato dijo SÍ a unirla (27 dic); la une D y la prueba la corrige E. PC, Chrome: Guíame 47 de 47 a 360 y 390; `probar-por-que` 15 de 16. La falla es de la prueba (de E): solo acepta el botón a la izquierda; a la derecha empieza en 71 % del ancho y `kit/camara.js` no lo cuenta. Avisado a D.
- **Sal recuperada:** `arreglo/separacion-sal`, subida. Los 4 mL quedan como supuesto, sin fuente; qué se buscó y cómo medirlo en `docs/propuestas/separacion-sal.md` de esa rama. No mover el límite de 90.
- **Dos avisos del motor en la balanza, ciertos y arreglados:** `arreglo/balanza-dos-avisos` = `056f6243`, subida, con ronda-4 `83e34b7d`. Por aprobar y unir. Chrome de la PC a 433: con el crisol sin tocar, en alta, de 60 a 0 cuadros por segundo; contestar bien y subir la vista o recargarse ya no cuenta error. Suite: errores, visibles y niveles a 433 (61 de 61); técnica y Guíame a 360 (43 de 43). Mientras el crisol se enfría sí dibuja, cerca de un minuto, hasta 23 °C. No se tocó `kit/` ni el modelo.

## Ramas y carpetas (todo subido)

| Qué | Rama y commit | Carpeta en `C:\Users\Gato\Documents\` |
|---|---|---|
| Relevo y propuestas | `piezas/quimica-completa` | `biblioteca-C` |
| Balanza, lista para que D la una | `conectar/balanza-numeros` = `ef3398b8` | `biblioteca-C-bal` |
| Sal (trae la balanza) | `conectar/sal` = `db95a41f` (rama activa ahí) | `biblioteca-C-bal` |
| Agitador de separación, SIN VER | `conectar/mechero-separacion-manos` = `47020749` | `biblioteca-C-sep` |

**Ya respaldado en `respaldo/c-locales` (31 dic; no se une), sin commit en esta rama a propósito:** 23 capturas regeneradas (`docs/carriles/C-capturas/gestos`, `docs/pulido`); `interactivos/sub-flama/` (está en `prototipos/C-flama`; solo cambia `sub-flama.css`, respaldado en `docs/carriles/C-pendiente/sub-flama-volver.patch`); `kit/minijuego.css` y `.js` (copias de D, `ef492154`). Nunca `git commit -a` ahí.

## Terminado (falta la aprobación de Gato)

- **Balanza.** Chrome de la PC: monedas 23 de 23 (10 de 10 pasos), brazos 23 de 23 (360 y 433), guía + técnica 360 43 de 43, toques + pellizco 35 de 35. Arreglado: el atorón por redondeo (`CERCA_G`) y que tocar una pesa apagaba el encuadre (`orbitadoAntes`). Avisado a D: no subir más a esa rama sin avisarle.
- **Sal.** Chrome de la PC: sal 19 de 19, visibles 36 de 36, técnica + errores 360 53 de 53; `probar-sal.mjs` bien en node.

**No visto:** nada en celular real; soltar la sal con la mano (las pruebas la ponen directo); limpiarla en deluxe y en PC; el agitador.

## A medias y siguiente paso

1. **Balanza y sal: ya unidas** en `integracion/ronda-4` (`6cddc3f6`). D avisó el 26 dic que fue con el sí de Gato y que sus pruebas en la PC salieron sin fallas. No hay nada que hacer ahí.
2. **Mesa de la balanza** (Gato: SÍ; sin empezar, esperar el encargo). En rama aparte, desde ronda-4, según `docs/propuestas/balanza-mesa/`: más grande en celular, menos pared arriba, el fondo no compite con las escalas y los pasos conservan su acercamiento. Mandar 360, 433 y PC, KB y cuadros por segundo.
3. **Números del 3D** que chocan con la línea del brazo de abajo (60, 80, 200): separarlos. Si pide Blender, solo decir qué se cambiaría y esperar.
4. **Interfaz 1.3.0 de F** (`diseno/muestra` `9a8c5a6c`): F dice que Gato no la quiere en ninguna pieza antes de abrir la fábrica. Con ella van los botones claros y los avisos A7.
5. **Lente en lugar de la página negra:** idea aprobada; NO empezarla antes de abrir la fábrica.
6. **Agitador:** verlo en Chrome.
7. Cuando D suba el reposo nítido: `reposoNitido: true` en `crearPintor` (`balanza.js`).

Anotado, sin tocar: portada crema; masa de la sal (10 g) sin fuente; en ligera no se dibuja el temblor del crisol; la flecha de la pista cae sola a otro renglón a 433; al limpiar, algunos granos se van sin que el paño pase encima.

## Decisiones de Gato vigentes

- Fábrica: abierta 31 dic (margen 3 ene), probada 6 ene. En sus cinco piezas, solo arreglos.
- Nadie une nada sin su sí, salvo lo ya aprobado a D. Nadie borra archivos: los que no se usan se listan (lista en `archivo/C.md`). `mechero.glb` se queda.
- En ligera, ningún paso pide leer los números del 3D: se leen de cerca.
- Blender en pausa hasta que avise. Personajes, laboratorios oscuros, casa e idea nueva del mechero, hasta el 26 feb.
- No tocar `kit/` (excepción: `kit/sal.js`), Maitl, Ollin ni páginas de B.
- Lo que no mide velocidad lo corre el coordinador en la nube; en la PC, solo lo que Gato autorice.
- Disco: parar si baja de 20 GB. Mirar cada captura a tamaño completo; lo no visto se dice.
- Lo que él decide va al final, bajo «DECISIÓN PARA GATO», con recomendación.

## Errores que ya costaron tiempo

- Una ficha por chat en la fila: juntar pruebas en un `SOLO=a,b` o esperar.
- No cambiar de rama ni armar en `biblioteca-C-bal` mientras corre una prueba: lee esa carpeta.
- Antes de culpar a la pieza, revisar la prueba. En la nube hay pocos cuadros y una animación puede no terminar a tiempo.
- Una muestra dentro del vidrio de reloj no lo «tapa» (`revisarMuestra`).
- Si algo no se reacomoda, mirar primero `orbitado`, `viaje` y `gesto` en `cuadro()`.
- `armar` toca `plantilla/pagina/armado`: regresarlo con `git checkout --`.
- `node_modules` de `biblioteca-C-bal` es una unión al de `biblioteca-C`: no borrarlo.
- Los datos de la balanza van en dos copias iguales: `interactivos/balanza/` y `datos-instrumentos/`.

## Comandos (en la carpeta de la rama)

```
CARRIL=C SOLO=monedas ANCHO=360 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-balanza" "node plantilla/modelos/balanza/fuentes/captura-balanza.mjs C:/Users/Gato/Documents/carril-C-pruebas/<carpeta nueva>"
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
npm run -s armar; npm run -s armar:revisar; npm run -s tipos; npm run -s revisar:reglas; npx eslint <archivos>
```

`SOLO`: monedas, brazos, guia, tecnica, toques, pellizco, errores, visibles, sal, niveles, lectura.
Para verla: `npx serve -l 8105` y `/plantilla/interactivos/balanza/` (comando sin probar).

## Leer primero

1. `C:\Users\Gato\Documents\CLAUDE.md`
2. `docs/lecciones.md`
3. `plantilla/interactivos/balanza/balanza.js` (solo lo que toque)
4. `plantilla/modelos/balanza/fuentes/captura-balanza.mjs`
5. `plantilla/interactivos/kit/sal.js`
