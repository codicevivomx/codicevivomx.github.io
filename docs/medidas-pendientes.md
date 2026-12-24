# Medidas de rendimiento pendientes

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| A · `motores/microscopio-pendientes` | `plantilla/interactivos/microscopio-demo/` (también con `?incognita=1&muestra=mejilla&guia=enfocar`) | ligera; después alta y deluxe | Cuadros por segundo girando la vista y moviendo la platina, durante un cambio de nivel (ligera → alta → deluxe): la página vuelve a acomodar el modelo en cada cuadro de la transición (300 ms) | El de la pieza: 30 cuadros por segundo en cel de gama baja con ligera; sin cuadros de más de 50 ms durante la transición |
| A · `motores/microscopio-pendientes` | la misma, por el ocular, laminilla de cebolla a 40× | deluxe | Cada cuánto la calidad automática cambia la resolución del campo (676 ↔ 507 px en 390 px de ancho) mientras se enfoca: en la prueba pasó a medio barrido con la tarjeta de la PC | Que no cambie más de una vez por barrido de enfoque ni se note un brinco |
| A · `motores/microscopio-seis` | `plantilla/interactivos/microscopio-demo/` sin `?captura=` (con misterio y Guíame de 17 pasos) y por el ocular | ligera; después alta y deluxe | Cuadros por segundo moviendo el tornillo grande y el chico (cada cuadro con cambios llama a Ollin: `aOllin` + `darPasos(1)`); arranque (la página carga ahora el núcleo de Ollin, la óptica y el cuaderno); tiempo de «Al cuaderno» (copia el campo a JPEG de 1024 px) | los de la pieza: 30 cuadros por segundo en ligera; arranque sin subir más de 10 % contra `integracion/ronda-2` |

## Cuentas sin turno (23 dic, rama `motores/microscopio-pendientes`)

Esta etapa no cambió modelos ni texturas. Paquetes del microscopio (los de C, sin tocar):

| Nivel | Descarga | Triángulos | Llamadas de dibujo |
|---|---|---|---|
| ligera | 190 KB (tope 190) | 24,976 (tope 60,000) | 40 |
| alta | 278 KB (tope 280) | 49,534 (tope 120,000) | 40 |
| deluxe | 531 KB (tope 600) | 135,839 (tope 250,000) | 26 |

Triángulos y llamadas: de `probar-tlahcuilo` del 23 dic sobre `motores/tlahcuilo-retoques` (mismos paquetes). El código
de la página (`armado/demo.js`) pesa 1,100 KB sin comprimir, igual que antes de esta etapa (cambian 21 líneas). Texturas:
no se agregó ni cambió ninguna.

## Cuentas sin turno (23 dic, rama `motores/microscopio-seis`)

Sin modelos ni texturas nuevas (mismos paquetes de arriba). El código de la página al abrir (`armado/demo.js`) pasó de
1,110,707 a 1,166,723 bytes sin comprimir (55 KB más): entran el núcleo de Ollin con el módulo de óptica y su tabla, el cuaderno
(`kit/cuaderno.js`), la ficha del instrumento y `tlamatini.json`. `kit/cuaderno.css` es una hoja más al abrir.
Llamadas de dibujo y triángulos: sin cambio (no se tocó el 3D). **Rendimiento sin medir.**

Con los objetos en la mesa y la interfaz 1.0 (mismo día): `armado/demo.js` pesa 1213861 bytes; `kit/demo.css`, 64317 bytes, y la letra
Inter suma 48368 bytes a cada pieza. **Medir en cel de gama baja:** cuadros por segundo con el vidrio translúcido (`backdrop-filter`)
sobre el 3D mientras se gira la vista, y el arranque con la letra nueva. **Rendimiento sin medir.**
