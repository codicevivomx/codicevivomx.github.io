# Prueba chica: la sal sobre la foto real

Rama `prueba/sal-sobre-foto`. No está conectada a nada: es para verla y decidir.

**Qué es.** Un modelo encima de una foto real. La foto se queda; por cada célula se dibuja lo de adentro juntándose hacia el centro. En cuanto algo se mueve, el letrero dice «Modelo sobre una foto real · No es un video · acelerado».

**La foto y su permiso.** [Plasmolysis of red onion (Allium cepa) cells](https://commons.wikimedia.org/wiki/File:Plasmolysis_of_red_onion_(Allium_cepa)_cells.jpg), Trương Minh Khải, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es): deja modificarla si se da crédito, se enlaza la licencia y se dice que se cambió. La página hace las tres cosas.

**Ojo.** Según su autor, la foto ya es de células en plasmólisis: algunas ya venían un poco despegadas. El agua de la llave las regresa a como están en la foto, no a llenas del todo. La página lo dice.

**Con qué se comparó** (cebolla real en agua con sal: la pared no se mueve, lo de adentro se despega con las puntas redondas y cada célula va a su ritmo):

- [Red onion plasmolysis timelapse](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis_timelapse.webm) y [Red onion plasmolysis](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis.webm), Gabe Classon, CC0, 400×.
- [Onion peel, hypertensive solution](https://commons.wikimedia.org/wiki/File:Onion_peel_under_a_microscope(hypertensive_solution).jpg) y su regreso al agua, Kristina Tsimlyakowa, CC BY 4.0.

**Para después, sin meter todavía: «Así se ve de verdad».** Gato aprobó la dirección (25 dic 2026) y quiere el video real al final. No se construye hasta que él lo pida.

- Autor: Gabe Classon. Cebolla morada en agua con sal, 400×, grabado en 2017.
- [Completo, 2 min 12 s, 38 MB](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis.webm) · [A 8 veces la velocidad, 9 s, 250 KB](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis_timelapse.webm)
- Licencia: CC0 (dominio público). Comprobada el 25 dic 2026 en las dos páginas y en [el video original](https://www.youtube.com/watch?v=pGw9rNUn3F8), donde el propio autor lo libera. No pide crédito; se lo damos igual.

**Verificar.** Cuánto se encoge cada célula y en cuánto tiempo: es una escala de prueba, no una medida.

**Cómo se hace.** `fuentes/`: `seg.py` separa las células, `prep.py` calcula por dónde se encogen, `contenido.py` quita la pared de lo de adentro y `hornear.py` escribe los archivos. `node pruebas/probar-modelo.mjs` revisa la cuenta; `pruebas/grabar-sal.mjs` graba el video.
