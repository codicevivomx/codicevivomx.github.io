# Prueba chica: la sal sobre la foto real

Rama `prueba/sal-sobre-foto`. No está conectada a nada: es para verla y decidir.

**Qué es.** Un modelo encima de una foto real. La foto se queda; por cada célula se dibuja lo de adentro juntándose hacia el centro. En cuanto algo se mueve, el letrero dice «Modelo sobre una foto real · No es un video · acelerado».

**La foto y su permiso.** [Plasmolysis of red onion (Allium cepa) cells](https://commons.wikimedia.org/wiki/File:Plasmolysis_of_red_onion_(Allium_cepa)_cells.jpg), Trương Minh Khải, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es): deja modificarla si se da crédito, se enlaza la licencia y se dice que se cambió. La página hace las tres cosas.

**Ojo.** Según su autor, la foto ya es de células en plasmólisis: algunas ya venían un poco despegadas. El agua de la llave las regresa a como están en la foto, no a llenas del todo. La página lo dice.

**Con qué se comparó** (cebolla real en agua con sal: la pared no se mueve, lo de adentro se despega con las puntas redondas y cada célula va a su ritmo):

- [Red onion plasmolysis timelapse](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis_timelapse.webm) y [Red onion plasmolysis](https://commons.wikimedia.org/wiki/File:Red_onion_plasmolysis.webm), Gabe Classon, CC0, 400×.
- [Onion peel, hypertensive solution](https://commons.wikimedia.org/wiki/File:Onion_peel_under_a_microscope(hypertensive_solution).jpg) y su regreso al agua, Kristina Tsimlyakowa, CC BY 4.0.

**Verificar.** Cuánto se encoge cada célula y en cuánto tiempo: es una escala de prueba, no una medida.

**Cómo se hace.** `fuentes/`: `seg.py` separa las células, `prep.py` calcula por dónde se encogen, `contenido.py` quita la pared de lo de adentro y `hornear.py` escribe los archivos. `node pruebas/probar-modelo.mjs` revisa la cuenta; `pruebas/grabar-sal.mjs` graba el video.
