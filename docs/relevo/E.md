# Relevo · carril E

31 dic 2026. Carpeta `biblioteca-e`, puerto 8005. Todo lo anterior, completo, al final de [archivo/E.md](archivo/E.md).

## Cebolla morada · textos

- **Aprobados por Gato el 31 dic** (`d3891f8a`). Coordinación los midió a 360 y 433: caben. Lista con fuentes: `docs/propuestas/textos-morada.md`, en `arreglo/textos-morada`.
- Sigue fuera del cajón. Al meterla hace falta su texto a 4× en `por_muestra`; la propuesta está al final de la lista. `revisar:frases` cuenta nueve ahí: serán diez.

## Maguey, sangre, hoja y diatomeas en Foto · textos

- **Aprobados por Gato el 31 dic:** los textos de maguey, sangre y hoja (`a18addbd`) y mis dos propuestas (avisar Wright; no nombrar las rayitas de las diatomeas). Coordinación midió a 360 y 433: «A 4× no hay foto. Esto es Realista.» queda en dos renglones.
- **Hecho después,** `de0e4c86`, en `arreglo/textos-morada` (carpeta `node_modules/.wt-morada`), subido. Lista con fuentes: `docs/propuestas/textos-maguey.md`.
  - Molde: «Es un molde: no copia el color.» / «En Foto a 10×, los estomas se ven verdes.»
  - Sangre: «Esta sangre está teñida con Wright, otro colorante.» en `creditos.json`, para el botón del ocular. En la práctica va en dos partes, `avisos.foto_sangre`, para no pasar de dos renglones. Las dos páginas de Commons dicen «Wright's stain»; la ficha sigue en Giemsa porque describe Dibujo y Realista.
  - Diatomeas, Foto a 40×: solo la forma, también en la guía. Dibujo y Realista, igual.
- **Pasan:** `lint`, `armar:revisar`, `revisar:reglas`, `revisar:frases`, `revisar:encontrar`, `probar-encontrar`. `tipos` da el mismo error ajeno, en `kit/ollin/donde.js`. No abrí Chrome.
- **Ojo al unir con B:** añadí `ve` a la foto de diatomeas en `celulas.js`, junto a `topes` y `entrada`, que B está ajustando. Se quedan los topes y la entrada de B y mi `ve`; luego `armar`. Si su entrada nueva enseña otras formas, hay que releer la frase.
- **Falta, de A:** en la práctica, enseñar al entrar a Foto `avisos.foto_maguey_40x` (40×) y `avisos.foto_sangre` (40× y 100×), y `avisos.sin_foto` también al cambiar de lente ya en Foto. `{lente}` se cambia por «4×».
- **Falta, de Coordinación:** medir a 360 y 433 el aviso del molde, el de sangre (los dos) y las diatomeas a 40×.
- **Falta, de Gato:** ver las frases nuevas. En Foto a 100× las diatomeas siguen nombrando estrías y rafe: ahí se ven rayitas en algunas; el rafe no lo distinguí.

## Pendiente de antes (detalle en el archivo)

- **Comodidad:** ver todas las frases en pantalla a 360 y 433 cuando A las conecte; confirmar Tlamatini 1.4.0.
- **Textos del microscopio:** `docs/revision-textos-microscopio.md` (`arreglo/reunion-e`) espera que Gato diga qué números aprueba.
- **4 al 10 de enero:** revisar los diez cambios de sonido de la probeta antes de que D los una.
- **Cuaderno,** después de abrir la fábrica: impresión limpia, renglón para el nombre y Regresar.

## Vigente

- Solo mi rama, `[skip ci]`, sin main, sin forzar, sin PR. No se borra nada sin permiso de Gato.
- `armar.mjs`, siempre con el nombre de la pieza. Hay que mirar las fotos aunque la prueba pase.
