# Interfaz de Amoxtli · registro de cambios

**Versión vigente: 1.2.1.** Está escrita en la primera línea de `fundamentos.css`, `piezas.css` y `ayudante.css`.

Está congelada: un nombre de variable, de clase o de pieza no cambia ni desaparece dentro de la 1.

- **1.0.x**, arreglos: algo se veía o se leía mal. No hay que tocar nada en las piezas.
- **1.x.0**, algo nuevo: una pieza, un ícono o una variable más. Lo que ya usas sigue igual.
- **2.0.0**, algo se renombra o se quita. Solo con el visto bueno de Gato y con su tabla de cambio.

Solo F edita esta carpeta. Si falta algo o algo no te sirve, escríbelo en `docs/carriles/` de tu carril y F lo agrega aquí.

## 1.3.0 · en preparación: todavía no la tomes

Es la sección A7 de la guía, que Gato aprobó el 26 dic. Nada se renombra. Falta la hoja de luz que está rehaciendo el chat de diseño.

- El ayudante sigue siendo oscuro en todas partes, y sobre una escena clara su cuerpo sube de 78 a 90 % (`--v-ayudante`). No hay que tocar nada en las piezas.

## 1.2.1 · 26 dic 2026

- El borde de luz sale parejo en cualquier lugar de la pantalla. En los ayudantes se veían tramos el doble de gruesos, porque 1.4 px no cae en píxeles enteros. No hay que tocar nada en las piezas.
- `revisaLugar` tolera medio píxel también en las orillas, como ya hacía con los tamaños: en proyector marcaba 19.797 contra 19.8.

## 1.2.0 · 26 dic 2026

Gato aprobó la guía de diseño y el vidrio de las escenas claras. Nada se renombró.

- **Nuevo:** los ayudantes, en `ayudante.css` y `ayudantes.js`: ojo, asa de la liga, mano, lupa, flecha y flecha que gira. Necesitan `piezas.css`. Sustituyen a `.senal`, que sigue funcionando en las piezas que ya la usan.
- **Nuevo:** borde de luz del botón azul (`--acento-luz`). Aparece solo, sin tocar las piezas.
- **Cambia lo que ya usas:** en `data-tema="claro"`, la sombra del vidrio es azulada y un poco más firme (`--v-sombra`).
- **Nuevo:** `data-tema="oscuro"` y `data-nitido` también sirven en un elemento de adentro, no solo donde va `class="ax"`. Variables `--v-flecha` y `--v-halo`, para lo que se dibuja directo sobre la escena.
- **Nuevo:** `pruebas/revisar-lugar.js`, la prueba del lugar de los botones, y el contraste de los ayudantes en `probar-contraste.mjs`.
- **`docs/interfaz.md`** es un solo documento con la guía aprobada: umbral, vidrio, ayudantes, lugares y nueve pruebas.

## 1.1.0 · 24 dic 2026

- **Nuevo:** `.redondo`, para el botón de un solo ícono (regresar, cuaderno, ajustes, cerrar). Se suma a `.boton.sobre.icono`. Nada de lo que ya usas cambia.
- **Reglas de Gato en `docs/interfaz.md`:** «Nada de cortes duros» y «Los tres botones».

## 1.0.0 · 23 dic 2026

Gato eligió la dirección B, «Tinta y vidrio».

- **Esquinas.** Botones con las esquinas de la portada (`--r-control`, 15 px) y separados de la orilla. Ningún botón va a ras.
- **Hojas.** Se apoyan en la orilla y redondean las esquinas que quedan libres, también en PC (`--r-tarjeta`, 20 px).
- **Portada del muestrario** igual a la de la página: tres entradas del mismo nivel, «Entrar al laboratorio» y «El salón».
- **Se quitó** la dirección A y el atributo `data-direccion`. Si quedó escrito en alguna página, no hace nada.
- **Nuevo:** `puente.css`, para adoptarla sin reescribir los colores, y `.grupo`, varios íconos en un solo vidrio.

## 0.1.0 · 23 dic 2026

Propuesta con dos direcciones, A «Vidrio líquido» y B «Tinta y vidrio», para que Gato eligiera.
