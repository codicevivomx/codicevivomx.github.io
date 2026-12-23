# Medidas de rendimiento pendientes

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| A · `motores/microscopio-pendientes` | `plantilla/interactivos/microscopio-demo/` (también con `?incognita=1&muestra=mejilla&guia=enfocar`) | ligera; después alta y deluxe | Cuadros por segundo girando la vista y moviendo la platina, durante un cambio de nivel (ligera → alta → deluxe): la página vuelve a acomodar el modelo en cada cuadro de la transición (300 ms) | El de la pieza: 30 cuadros por segundo en cel de gama baja con ligera; sin cuadros de más de 50 ms durante la transición |
| A · `motores/microscopio-pendientes` | la misma, por el ocular, laminilla de cebolla a 40× | deluxe | Cada cuánto la calidad automática cambia la resolución del campo (676 ↔ 507 px en 390 px de ancho) mientras se enfoca: en la prueba pasó a medio barrido con la tarjeta de la PC | Que no cambie más de una vez por barrido de enfoque ni se note un brinco |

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
