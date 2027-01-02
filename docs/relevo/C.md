# Relevo del carril C (1 ene 2027, noche)

Soy el chat C de Amoxtli: objetos 3D y manos. Responder en español de México, corto. Lo anterior, completo, al final de `archivo/C.md` (buscar solo lo que pida el encargo).

## Lo último: piezas de «Ver por dentro» del microscopio (ENTREGADO, falta Gato)
- **Rama** `piezas/ver-por-dentro` = `c52e864d`, carpeta `biblioteca-C-dentro`, desde `integracion/comodidad`. Cinco commits, uno por grupo; solo archivos nuevos.
- **Hoja para A, con la tabla y los cambios:** `amoxtli-reunion\ver-por-dentro\c\C-para-A.md`. Las fotos, en la misma carpeta.
- **Las piezas salen por código, sin Blender:** en `plantilla/modelos/microscopio/fuentes/`, `dentro.mjs` las genera, `medir-dentro.mjs` busca cruces y `foto-dentro.mjs` saca las fotos (con turno). El movimiento vive en `microscopio-demo/por-dentro-mueve.js`.
- **Medido:** cero cruces en los tres niveles, 423 posiciones. Ligera 21 142 triángulos y 160 KB; alta 53 624 y 284 KB; deluxe 98 500 y 428 KB.

## Falta
- **De Gato:** ver las fotos y decidir el clic (el anillo bajó unos 27 mm y es más delgado, porque se salía del brazo).
- **De A, después del domingo:** conectarlas: vidrio, rayo y movimiento.
- **De antes, de Gato:** el sí a la postura del diafragma (rama `piezas/oficio-manos`, `f6e74778`) y decirle a A que ponga el cable enchufado (`b4a81fba`).
- **De antes, de A:** la laminilla al dejarla, gotero, papel, y entrada y salida en el ocular. Hoja: `comodidad\C-posturas-para-A.md`.
- **De antes, de C:** ajustar el guion `papel` de `viajes/microscopio-demo.mjs` cuando A corrija; volver a medir las posturas de probeta, pH, balanza, mechero y separación.

## Sin comprobar
- Las piezas dentro de la práctica y en un celular real. `revisar:lectura` no se corrió: pide Chrome y no cambió ninguna página.
- Si `tope_platina` entra en la perilla grande cuando la platina baja 20 mm.

## Lo que no hay que repetir
- Subí los cinco grupos juntos al final; el encargo pedía subir cada uno en cuanto pasara.
- Un dibujo aprobado puede no caber en la carcasa: medir cada pieza en su lugar antes de afinar la forma.
- Una medida rara se comprueba por otro camino antes de dársela a otro chat.
- Un turno dura 15 minutos como máximo: fotos en tandas.
