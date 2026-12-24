# Guía de rendimiento 3D · versión para G (24 dic 2026)

Pedido de Gato: todo el rendimiento posible **sin bajar la calidad**, con trucos de videojuego, y que pienses por tu cuenta.
Base revisada: `141a1f3e`, `historia/tenochtitlan/dia-claro/`. El coordinador leyó el código; compruébalo antes de actuar.

## 1. Idea central
A 15 cuadros por segundo, un cuadro tarda 67 ms; a 60, 16.7 ms. Los juegos calculan antes lo que no cambia y no gastan en lo que nadie nota.
Aquí el sol no se mueve, la ciudad no se mueve y la cámara va por un camino conocido. Hoy casi todo se recalcula como si pudiera cambiar.

## 2. Diagnóstico

### Medido por Gato (Motorola Edge 50 Ultra, pantalla con densidad 2.81)
| Tramo | Alta | Deluxe |
|---|---|---|
| Lago, inicio | 60 | unos 15 en el vuelo, sin separar por tramo |
| Canal y casas | 38 a 40 | |
| Llegando al templo | 40 a 50 | |
| Final, cámara quieta | 60 | |

Los 60 pueden ser el tope de la pantalla: mide milisegundos. El peor tramo es canal y ciudad (segundos 13 a 21).
Este celular corrió 148 mil triángulos a 120 cuadros en noviembre, con materiales mucho más simples. Los tres niveles del vuelo llevan casi los mismos triángulos; lo que cambia es el costo por píxel.

### Qué parece costar (hipótesis por medir)
| Dónde | Qué pasa |
|---|---|
| `NIVELES` y `talla()` | Deluxe en movimiento: densidad 2.81 × `mov` 1.25 = 3.5. Unos 4.4 millones de píxeles contra 2.8 de la pantalla. Alta: 1.4. Más MSAA de 4 en `varias()` |
| `sombraEn` | SOMBRA_B + SOMBRA_N: hasta 36 lecturas por píxel en deluxe y 22 en alta, con el sol fijo. También se usa en el agua |
| `material.frag` | `cal()` hace más de diez lecturas. `cerca` y `medio` bajan el efecto con la distancia, pero las lecturas se hacen igual |
| `escena()` y `lago.frag` | El reflejo es otra escena completa, con MSAA y mipmaps; se limpia y se copia aunque casi no haya agua a la vista |
| Pasos por cuadro | Olas, sombras, escena, dos copias, hueco, espejo, copia, agua, efectos, cinco de brillo y final. En tarjetas por mosaicos, cada cambio cuesta |
| Memoria | No hay `invalidateFramebuffer` en `dibuja.js` |
| `malla()` | `CULL_FACE` siempre apagado; no hay orden de cerca a lejos; las hojas usan `discard` y alfa a cobertura |

### Por qué aparecen y desaparecen cosas
Comparé t − 0.0001 y t + 0.0001 s (390 × 780, alta, densidad 1). Píxeles con diferencia mayor a 24 de 255:

| Segundo | 8 | 12 | 14 | 16 | 17 | 18 | 19 | 20 | 23 |
|---|---|---|---|---|---|---|---|---|---|
| % que salta | 1.0 | 1.8 | 3.9 | 2.0 | 3.8 | 3.9 | 4.5 | 3.9 | 1.2 |

Fuera del cambio de segundo también hay saltos: 3.3 % en 17.5, 3.9 % en 18.5, 1.9 % en 19.5 y 2.5 % en 20.5. Al menos una parte son zonas de sombra que se rehacen.
1. `tramo(t)` cambia las listas en segundos enteros. En el 17 entran 35 412 triángulos y salen 15 854, todos juntos.
2. `visto.py` y `rangos()` quitan lo que ocupa pocos píxeles. Se borra en vez de cambiarse por algo sencillo: árboles lejanos, tules y reflejos.
3. Las piezas con dos versiones (`RANGO`) se cambian de golpe.
4. Lo visible se contó a 1280 × 720; deluxe dibuja más fino.

## 3. Metas
| Equipo y nivel | Meta | Nunca menos de |
|---|---|---|
| Celular de Gato, alta | 60 | 50 |
| Celular de Gato, deluxe | 60 | 45 |
| Celular sencillo, ligera | 30 | 28 |
| PC del aula, alta | 60 | 45 |

- Promedio y 1 % peor en los 27 s, y otra vez tras 3 minutos, por el calor.
- **Salto puro:** 0.3 % o menos en cualquier instante. Agrega la prueba cada 0.25 s, de ida, de regreso y volteando.
- **Calidad:** comparación a ciegas, a tamaño completo. Si Gato distingue la nueva y le gusta menos, el truco no entra.
- **Peso:** ligera y alta, 7.5 millones de bytes. **Gato aceptó que deluxe pese más: tope de 12**, cargados por partes. El primer cuadro no puede tardar más que hoy (2.9).

## 4. Trucos

**A. Calcular antes**
1. Sombra del sol horneada para todo lo quieto.
2. Rebote y sombra de contacto horneados en textura. Quita el aspecto de plastilina de la plaza y además ahorra.
3. Materiales ya mezclados en textura cerca de la cámara.
4. Material por distancia: completo, sencillo y de un color con su luz. De verdad sin lecturas, no solo atenuadas.

**B. No dibujar lo que no se nota**
5. Deluxe nunca pasa de la pantalla. En movimiento, algo menos, con reescalado nítido; quieto, máxima calidad.
6. Resolución que se ajusta sola, en pasos que no se vean.
7. Lejanía como telón: ciudad lejana, sierra y nubes en capas con profundidad que se reutilizan.
8. Impostores para árboles y casas lejanas. Se cambian, nunca se quitan.
9. Primero lo sólido y cercano; hojas al final. Descarta caras de atrás en lo cerrado.
10. Follaje con menos tarjetas encimadas.

**C. Agua**
11. Sin agua a la vista, ni reflejo ni su preparación.
12. Reflejo con modelos y materiales sencillos.
13. Lo lejano reflejado sale del telón.

**D. Tarjeta**
14. Une pasos y usa `invalidateFramebuffer`.
15. Prueba 2 muestras en vez de 4 cuando la resolución ya es alta.
16. Texturas comprimidas para tarjeta, si la descarga lo permite.

**E. Que nada salte**
17. Todo se prende antes de verse o cuando aún es diminuto.
18. Cambios repartidos en el tiempo.
19. Transición de 0.3 a 0.5 s solo en lo que cambia. El punteado puede ser caro en celular: compáralo con crecer desde la base o esconder el cambio en la bruma.
20. Margen de ida y vuelta, también al volar hacia atrás.
21. Calcula lo visible a la resolución real de cada nivel.

## 5. Cómo pensar (ciclo obligatorio)
1. Mide qué cuesta más ahora.
2. Escribe la hipótesis y cuántos milisegundos esperas ganar.
3. Haz la prueba mínima, con interruptor.
4. Compara milisegundos, salto puro e imagen.
5. Decide: entra, se corrige o se tira. Si gana menos de 0.5 ms, o se nota, se tira. Los que solo quitan saltos entran si no cuestan más de 0.5 ms.
6. Anota todo en la bitácora, también los fracasos.
7. Pregúntate: ¿cambia de verdad en cada cuadro?, ¿alguien lo nota?, ¿se puede calcular antes?, ¿se puede reutilizar?, ¿cómo lo haría un juego de celular?
8. Vuelve al paso 1.

Cada tres trucos, propón dos que no estén aquí. Si esta guía se equivoca, dilo con la medida.

## 6. Etapas
0. **Autopsia.** 1. **Rápidas:** 5, 9, 11, 14, 15. 2. **Sin saltos:** 8, 17, 18, 20, 21. 3. **Luz horneada:** 1 y 2, primero la plaza. 4. **Materiales y telón:** 3, 4, 7, 12, 13. 5. **Pulido del modelado por zonas,** cada una con presupuesto en milisegundos.

## 7. Riesgos
- Con la sombra fija, cambiar de hora exige hornear otra vez.
- El telón se rompe si la cámara sale del camino o voltea mucho: revisa los 55° a cada lado.
- No todos los navegadores miden la tarjeta por dentro: la autopsia apaga partes y compara.
- Al apagar partes, la pantalla puede topar en 60 o 120 y esconder la ganancia.

## Fuentes
- https://developer.mozilla.org/en-US/docs/WebGL/WebGL_best_practices
- https://developers.meta.com/horizon/blog/loads-stores-passes-and-advanced-gpu-pipelines/
- https://cesium.com/blog/2022/10/20/smoother-lod-transitions-in-cesium-for-unreal/
- https://docs.godotengine.org/en/4.6/tutorials/3d/visibility_ranges.html
