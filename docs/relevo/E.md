# Relevo · carril E

31 dic 2026. Carpeta `biblioteca-e`, puerto 8005. Todo lo anterior, completo, al final de [archivo/E.md](archivo/E.md).

## Cebolla morada · textos

- **Aprobados por Gato el 31 dic** (`d3891f8a`). Coordinación los midió a 360 y 433: caben. Lista con fuentes: `docs/propuestas/textos-morada.md`, en `arreglo/textos-morada`.
- Sigue fuera del cajón. Al meterla hace falta su texto a 4× en `por_muestra`; la propuesta está al final de la lista. `revisar:frases` cuenta nueve ahí: serán diez.

## Maguey morado en Foto · textos

- Rama `arreglo/textos-morada`, commit `ee795ff9`, carpeta `node_modules/.wt-morada`. Subida. Ya trae `b239c44f` de B (la foto nueva). Fotos y dibujos, sin cambios míos.
- **Hecho:** cada modo dice lo que se ve. A 10× y 40× es la misma foto, así que corregí los dos. Antes y después: `docs/propuestas/textos-maguey.md`.
- **Ya sale solo:** los textos de la vista de siempre, el cajón, la guía y el aviso de lente sin foto al elegir «Foto».
- **Pasan:** `lint`, `armar:revisar`, `revisar:reglas`, `revisar:frases`, `revisar:encontrar`. `tipos` da el mismo error ajeno, en `kit/ollin/donde.js`.
- **Falta, de A:** en la práctica, enseñar `avisos.foto_maguey_40x` al entrar a Foto a 40×, y `avisos.sin_foto` también al cambiar de lente ya en Foto (hoy pasa a Realista sin decirlo). Los dos están en `comodidad.json`; `{lente}` se cambia por «4×».
- **Falta, de Coordinación:** medir a 360 y 433 los dos avisos (dos renglones), la guía y el cajón del maguey. No abrí Chrome.
- **Falta, de Gato:** leer y aprobar los textos.

## Pendiente de antes (detalle en el archivo)

- **Comodidad:** ver todas las frases en pantalla a 360 y 433 cuando A las conecte; confirmar Tlamatini 1.4.0.
- **Textos del microscopio:** `docs/revision-textos-microscopio.md` (`arreglo/reunion-e`) espera que Gato diga qué números aprueba.
- **4 al 10 de enero:** revisar los diez cambios de sonido de la probeta antes de que D los una.
- **Cuaderno,** después de abrir la fábrica: impresión limpia, renglón para el nombre y Regresar.

## Vigente

- Solo mi rama, `[skip ci]`, sin main, sin forzar, sin PR. No se borra nada sin permiso de Gato.
- `armar.mjs`, siempre con el nombre de la pieza. Hay que mirar las fotos aunque la prueba pase.
