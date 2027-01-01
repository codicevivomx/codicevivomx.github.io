# Miniaturas de Muestras (para F)

26 archivos WebP de 320 × 320 px; 351 KB en total (de 4.8 a 37.6 KB cada uno). Son cuadradas: el círculo lo recorta la página, como ahora.

**Nombres:** `<laminilla>-<modo>.webp`. Laminillas: las mismas claves de `MUESTRAS` (`cebolla`, `morada`, `mejilla`, `hoja`, `raiz`, `diatomeas`, `charco`, `sangre`, `yogur`, `maguey`). Modos: `dibujo`, `realista`, `foto`.

**Cómo elegirlas.** La lista está en `miniaturas.json`; si `foto` es `null`, se usa la de Realista:

```js
const L = lista.laminillas[clave], src = "miniaturas/" + (L[modo] || L.realista);
```

- `modo` es el que el alumno tiene puesto: «Foto» si eligió Foto (`ESTILO.foto`); si no, `realista` con `ESTILO.v >= 0.5` y `dibujo` con menos. Usa lo que eligió, no `vistaEstilo()`: esa contesta por la laminilla y el objetivo puestos (con la cebolla a 4× nunca dice «foto»).
- Sin foto en el ocular: `morada`, `mejilla`, `charco` y `yogur`. Ahí la miniatura es la de Realista: no le pongas «Foto».
- Con `modo` en foto se bajan solo las 10 que se ven; no hace falta adelantar las de los otros modos.
- `morada` todavía no está en el cajón: su miniatura se queda guardada hasta que entre.
- Créditos: cada foto trae el suyo (`credito`) en `miniaturas.json`. Son recortes reducidos y conservan su licencia. Varias no son las mismas fotos que las de `kit/ejemplos/ojos-y-manos/muestras/`.

**De dónde salen:** del lienzo del ocular, con la laminilla en foco y la lente limpia. El aumento de cada una está en `miniaturas.json`. Si cambia un dibujo, se rehacen todas, o una con `SOLO=morada`:

```
CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "hacer-miniaturas" "node plantilla/modelos/microscopio/fuentes/hacer-miniaturas.mjs"
```
