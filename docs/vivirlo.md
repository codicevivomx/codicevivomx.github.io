# Vivirlo · el estándar de la química (diseño, 20 dic 2026)

*Decisión de Gato (20 dic). Solo diseño: nada de esto se construye todavía. Dueño del documento: carril A.*

El boom de la química es **sentir que lo vives en la vida real**: lo que haces con la mano prende, suena, calienta,
salpica y deja huella, igual que en el laboratorio. Este estándar dice qué tiene que pasar, qué motor lo cumple y cómo
se prueba sin que nadie mire la pantalla. Se suma a `docs/estandar-instrumentos.md`. No lo reemplaza.

## 1. Alcance: el piloto

El piloto son **2 unidades por tema** (decisión de Gato, 20 dic):

| Unidad | Materia | Piezas | Nivel |
|---|---|---|---|
| **Lo vivo de cerca** | Biología 1° | microscopio deluxe + estereoscopio | deluxe |
| **Separar mezclas** | Química 3° | separación, con la balanza y el mechero como herramientas | deluxe |

Vivirlo se exige completo en **Separar mezclas**, la unidad con fuego. En **Lo vivo de cerca** valen la mano (§2.1), los
sentidos (§2.2, sin Ollin térmico), la cámara (§2.5) y las manos (§2.6).

Los motores: **Maitl** (la mano y el tacto, `kit/maitl*.js`), **Ollin** (la física, `kit/ollin/`), **Caquiztli** (el
sonido, `kit/caquiztli*.js`), **Tlahcuilo** (la pintura, `docs/tlahcuilo.md`) y la **cámara del kit** (`kit/camara.js`).
Vivirlo no pide un motor nuevo: pide que estos cinco se pasen el mismo número.

## 2. Los puntos

Cada punto lleva: qué se exige, qué motor lo cumple, qué ya existe, qué falta y cómo se prueba solo.

### 2.1 La mano causa todo, en menos de 100 ms

- **Qué:** cada cambio en la mesa nace de un gesto del alumno: Maitl → Ollin → Tlahcuilo. Del gesto al primer cuadro con
  el efecto pasan **menos de 100 ms**. No hay animaciones guionadas: nada se mueve con una línea de tiempo escrita en la
  pieza (la flama no «se anima», sale de la `potencia_W` de Ollin, cuadro a cuadro).
- **Motor:** Maitl manda el gesto (abrir la llave, girar el collarín, acercar el cerillo). Ollin cambia el estado en
  el mismo cuadro. Tlahcuilo y Caquiztli leen la vista de Ollin (`M.ver(id)`) en el cuadro siguiente.
- **Ya existe:** Ollin publica su vista por objeto. Caquiztli ya sigue a Ollin (`S.seguir(..., deOllin(...))`).
- **Falta:** una marca de tiempo del gesto que viaje hasta el cuadro que lo dibuja: el `id` del gesto de Maitl se anota en
  el registro de Ollin, y Tlahcuilo anota el primer cuadro que lo usa.
- **Prueba:**
  - **`probar-vivirlo.mjs` · latencia** (Chrome, 360 × 640, CPU ×4): 50 gestos por tipo (llave, collarín, cerillo,
    pinzas). Mide del `pointerdown` al primer cuadro donde el gancho de Tlahcuilo cambia. Falla si el p95 pasa de
    100 ms. Reporta p50, p95 y el peor caso.
  - **Revisión estática** (`revisar:vivirlo`, en la CI): ninguna pieza de la unidad usa `@keyframes`, `animate()` ni
    tweens sobre objetos de la mesa. Solo se permiten en la interfaz (paneles, botones).
  - **Mesa quieta:** sin gestos durante 60 s y con Ollin en reposo, la huella del cuadro no cambia (fuera de lo que Ollin
    mueve: flama encendida, hervor).

### 2.2 Los sentidos coinciden

- **Qué:** el sonido sale del estado de Ollin, con un **desfase menor a 50 ms**:

  | Se oye | Sale de (Ollin) | Clase |
  |---|---|---|
  | siseo del gas | `gas_sale` / `gas_g_s` del quemador | continuo |
  | «puf» al prender | evento `se_enciende` (y `llamarada` si había gas suelto) | golpe |
  | rugido que crece al abrir el aire | `potencia_W` y la apertura del collarín (volumen y tono) | continuo |
  | burbujeo | `burbujeo` del contenido (0–1) | continuo |
  | chisporroteo de la sal | `ebullicion_violenta` (y la proyección, §2.4) | efecto |

  La **vibración** va solo en los momentos clave: al prender, en la llamarada, en el aviso rojo de la mano, al apoyar
  algo pesado y cuando salta la sal. Respeta el ajuste «vibración» (encendida por omisión).
- **Motor:** Caquiztli (`S.seguir` para los continuos; los eventos de Ollin pasan como `ollin/<evento>`). La vibración
  es `vibrar()` del kit.
- **Ya existe:** continuos atados a Ollin (`docs/sonido.md` §3.3), con rampa de 150 ms. El registro de Caquiztli guarda
  cada sonido con su motivo. Hay campos de Ollin para el hervor y el gas.
- **Falta:** en la sala no hay sonidos para «puf», rugido de aire ni chisporroteo (los elige Gato, como siempre). El
  registro de Caquiztli tiene que anotar el tiempo de audio real (`currentTime` + `outputLatency`). `vibrar()` tiene que
  anotar en el mismo registro.
- **Prueba:**
  - **Sincronía:** por cada cambio de estado de Ollin, el sonido que le toca empieza a menos de 50 ms (tiempo de audio
    contra el tiempo del paso de Ollin). Por cada sonido, hay un estado que lo explica.
  - **«Ojos cerrados»:** la prueba recorre la práctica sin mirar la pantalla y lee solo el registro de sonido. De ese
    registro reconstruye la secuencia de estados (apagado → gas → prendido → hierve → seco → apagado). Tiene que ser
    igual a la de Ollin. Si dos estados distintos suenan igual, falla.
  - **Vibración:** cada momento clave vibra una vez. Con el ajuste apagado no vibra nada.

### 2.3 Imperfección real

- **Qué:** la flama, el hervor y las salpicaduras varían y no se repiten igual. Corre en tiempo real o acelerado, y
  **acelerado siempre con el aviso visible** del factor («×10»).
- **Motor:** Ollin (su `semilla` es el único azar y vive en el estado: misma semilla, mismo resultado; semilla nueva en
  cada práctica). Tlahcuilo toma el parpadeo de la flama del mismo azar sembrado, no de `Math.random()`. El reloj
  acelerado es `kit/reloj.js` (`R.factor`).
- **Ya existe:** semilla en Ollin y la huella de la práctica (16 dígitos).
- **Falta:** que la semilla mueva cosas que se ven: tiempo de arranque del hervor dentro de su rango, tamaño de
  burbuja y dirección de cada salpicadura. También el aviso del factor en pantalla.
- **Prueba:**
  - **Dos semillas dan resultados distintos dentro de rangos reales:** la misma práctica con 10 semillas. Las huellas son
    todas distintas, y cada medida (tiempo hasta hervir 50 mL, masa de sal que queda, número de salpicaduras) cae dentro
    del rango de `docs/referencias/calor.md`. Falla si dos semillas dan lo mismo o si una sale del rango.
  - **Misma semilla, mismo resultado** (ya se prueba con la huella).
  - **Aviso del reloj:** con `R.factor ≠ 1`, el aviso con el factor real está visible y es legible a 360 px.

### 2.4 Riesgo que se siente, sin gore, y huella persistente

- **Qué:** el peligro se nota (calor cerca de la mano, la llamarada, la sal que salta) sin heridas ni sangre. Lo que pasa
  deja huella que se queda: **hollín** bajo la cápsula, **centro quemado** de la tela de alambre, **cápsula manchada**,
  **residuo** de la sal.
- **Motor:** Ollin (peligro para la mano: aviso a 44 °C, rojo a 49 °C, `docs/ollin-peligro.md`; las marcas como estado)
  y Tlahcuilo (las pinta desde el estado).
- **Ya existe:** el peligro para la mano y los eventos `llamarada` y `ebullicion_violenta`.
- **Falta:** en Ollin, `hollin_mg` y el daño por temperatura (hoy `null` y «ninguno»: faltan datos con fuente). También
  la proyección con dirección y tamaño (para que la gota sepa adónde va, §2.7) y el residuo como masa en la cápsula.
- **Prueba:**
  - Tras la práctica y al enfriar, las marcas siguen ahí: `hollin_mg > 0` bajo flama amarilla, la tela marcada donde
    pegó la flama, el residuo igual a la sal que no saltó. El inventario de masa cuadra.
  - Ningún recurso de la unidad muestra sangre ni heridas (revisión de la lista de texturas y textos).

### 2.5 Cámara a la altura de los ojos

- **Qué:** la vista es la de quien está parado frente a la mesa. Cada acción se ve en primer plano: al girar el
  collarín, la cámara está en el collarín.
- **Motor:** la cámara del kit (`kit/camara.js`), con un «encuadre de acción» que Maitl pide al tomar algo. El alumno
  puede mover la cámara; el encuadre solo propone.
- **Prueba:** en cada acción del recorrido, el punto de la acción cae en el tercio central de la pantalla y la cámara
  está entre 35 y 55 cm sobre la mesa. Si el alumno ya movió la cámara, la prueba no exige nada.

### 2.6 Manos (Maitl)

- **Qué:** las manos holograma reaccionan como las del alumno:
  - se **tensan** al acercarse al calor (nivel `aviso` de Ollin);
  - se **retiran** del fuego según la temperatura (nivel `rojo`): la mano se aleja sola hasta salir de la zona;
  - **sacuden** si se queman (contacto en `rojo`).

  Cada objeto se toma con su agarre real: la cápsula caliente, **solo con pinzas**.
- **Motor:** Maitl (posturas y agarres, `docs/maitl-tacto.md` §3 b), con la temperatura de Ollin
  (`M.mano(...)` → `M.ver("mano")`). El dibujo de la mano pasa al kit (`kit/manos.js`).
- **Ya existe:** el peligro para la mano en Ollin y el diseño de agarres con herramienta y condición `si: "fria"`.
- **Falta:** las tres posturas nuevas (`tensa`, `retira`, `sacude`), `kit/manos.js` y las pinzas de crisol como
  herramienta.
- **Prueba** (`probar-maitl.mjs`, nuevas secciones):
  - Con Ollin forzado a 45 °C cerca de la mano, la postura es `tensa`. A 50 °C es `retira`, y la mano sale de la zona en
    menos de 300 ms.
  - Con un contacto en rojo, `sacude` una vez.
  - La cápsula a 80 °C con la mano se niega (aviso y vibración); con pinzas se toma.
  - El mono: inventario conservado y cero teletransportes, también con manos que se retiran solas.

### 2.7 Ojos (Tlahcuilo + cámara del kit, sin motor nuevo)

- **Qué:**
  - **Aire que ondula** frente a la cámara cerca de la flama.
  - **Deslumbre que se ajusta poco a poco**: al mirar la flama de cerca, la exposición baja en 1–2 s.
  - **Lentes de seguridad** que se empañan con el vapor y reciben la gota si salta la sal.
  - **Sin lentes: consecuencia.** Propuesta: la gota llega a la cámara, la vista se cierra un momento (parpadeo, sin
    dolor ni herida), la práctica anota «sin lentes» y la guía lo recuerda. **Gato decide el detalle.**

  Todo respeta «reducir movimiento» y **no hay destellos fuertes**.
- **Motor:** Tlahcuilo (una pasada de pantalla: ondulación, exposición, empañado y gota) y la cámara del kit (sabe dónde
  están los ojos y si hay lentes puestos). Los números salen de Ollin: `potencia_W` y la distancia a la flama para la
  ondulación; el vapor que sale (`burbujeo`) para el empañado; la proyección (§2.4) para la gota.
- **Falta:** la pasada de pantalla en Tlahcuilo y los lentes como objeto de Maitl (se toman y se ponen).
- **Con «reducir movimiento»:** sin ondulación, el empañado y la gota quedan como imagen fija que se desvanece, y la
  exposición cambia sin transición larga.
- **Prueba:**
  - **Destellos:** se capturan 3 s alrededor de la llamarada y de la sal. No hay más de 3 cambios fuertes de brillo por
    segundo (WCAG 2.3.1), y ningún cuadro cambia más de 20 % de luminancia media contra el anterior.
  - **Ondulación:** su amplitud (gancho de Tlahcuilo) crece con `potencia_W`, baja con la distancia y es 0 con la flama
    apagada o con «reducir movimiento».
  - **Lentes:**
    - con vapor, el empañado sube;
    - sin vapor, baja;
    - con una proyección hacia la cámara y lentes puestos, aparece la gota en el lente;
    - sin lentes, se anota la consecuencia.

## 3. Resumen: punto → motor → prueba

| Punto | Motor | Prueba automática |
|---|---|---|
| La mano causa todo, < 100 ms | Maitl → Ollin → Tlahcuilo | latencia p95 a CPU ×4; revisión sin animaciones guionadas; mesa quieta |
| Sentidos que coinciden, < 50 ms | Caquiztli + Ollin; `vibrar()` | sincronía por estado; «ojos cerrados»; vibración en momentos clave |
| Imperfección real | Ollin (semilla); Tlahcuilo; `kit/reloj.js` | 10 semillas distintas dentro de rangos reales; aviso del factor |
| Riesgo sin gore, huella | Ollin (peligro, hollín, daño, residuo); Tlahcuilo | marcas tras enfriar; inventario de masa |
| Cámara a la altura de los ojos | `kit/camara.js` | encuadre por acción |
| Manos | Maitl + `kit/manos.js` + Ollin | posturas por temperatura; agarre con pinzas; mono |
| Ojos | Tlahcuilo + `kit/camara.js` | destellos; ondulación; lentes |

## 4. Orden

1. Maitl, etapa 1 fusionada (en curso).
2. Tlahcuilo antes del 17 de enero, con los ganchos que Vivirlo necesita: el cuadro que usa cada gesto (§2.1), el azar
   sembrado (§2.3), la ondulación, la exposición y los lentes como pasada aparte (§2.7).
3. Lo que falta en Ollin (hollín, daño, proyección con dirección, residuo) espera datos con fuente. Lo que no tenga
   fuente se marca «verificar».
4. Las tres piezas de la química (separación, balanza, mechero) son de C. Cada pieza se conecta al terminar su motor,
   con `probar-vivirlo.mjs` como puerta.
