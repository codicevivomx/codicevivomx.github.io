# Maqueta mínima del Templo Mayor

`templo.glb`: 2,398 triángulos, 71 KB, sin texturas. Es para la página de Amoxtli (`docs/pagina/maqueta.md`, rama `diseno/pagina`). Vista de frente, la capilla azul queda a la izquierda (norte) y la roja a la derecha (sur). Está cerrada por los cuatro lados.

![Seis vistas](vistas.webp)

## Conectarla

1. Copiar `templo.glb` a `plantilla/pagina/modelos/templo.glb`.
2. En `plantilla/pagina/elenco.js`, poner `archivo: "modelos/templo.glb"` y volver a armar.
3. Corregir dos números en `plantilla/pagina/templo.js`, porque la maqueta provisional sumaba las capillas a los 45 m y aquí los 45 m son el total:
   - alto total: 45 m (hoy 60.8).
   - puerta de la capilla del sur, en metros y con el origen al centro del basamento: x 9.0, y 34.3, z 16.175 (hoy queda en y 46.1, z −8.2). Mide 4 × 4 m y tiene 2.2 m de fondo oscuro para que entre la cámara.

El cargador de la página ya la acepta: se probó en Node con su propio `crearTemplo`, sin abrir Chrome. Falta verla en la página con su luz y su contorno.

## Piezas

`plataforma` 34 · `cuerpo_1` a `cuerpo_4` 26 cada una · `escalinata` 872 (con alfardas, cabezas y braseros) · `capilla_norte` 806 · `capilla_sur` 582.

Metros, y hacia arriba, frente hacia +z. Medidas de `../estilos-3d/fuentes/templo.py`.

## Lo que se simplificó o se supone

- 36 peldaños por tramo en lugar de 108: cada uno vale por tres.
- Las cabezas de serpiente son un volumen sencillo, sin color.
- Supuesto: el ancho de las franjas azules (1.4 m cada 2 m), la madera de la puerta, los braseros de arriba y la orilla clara de cada cuerpo.
- Los tonos son los de la maqueta provisional de la página.

## Rehacerla

```
python maqueta.py
uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 mira.py vistas.png
```

`mira.py` busca huecos y caras al revés desde 60 lados y dos vistas de cerca.
