# Relevo de D (motores, molde e integración) · 1 ene 2027

Lo anterior, completo: `docs/relevo/archivo/D.md`. Búscalo solo si hace falta.

## Dónde
- **Rama:** `integracion/comodidad`. Contiene a `integracion/ronda-4` y, desde el 1 ene, a A `d736c275`, F `c200f37b`, B `bfa547db` y E `de0e4c86`.
- Se trabaja en una copia propia de esa rama (búscala con `git worktree list`), nunca en `biblioteca-infografias` ni en las de otros. `biblioteca-d` tiene otra rama.

## Encargo del 1 ene, la unión final: hecho, sin aprobar por Gato
1. **Unión.** Dos cosas no quedaron como en el ensayo: `encontrar.mjs` es la de B, pero recorre hasta la orilla como la práctica de A; `comodidad/pantalla.mjs` lleva los arreglos de A y de D.
2. **Textos.** «Arrastra la pinza {hacia}» y diatomeas a 100× en Foto sin rafe. Este último solo se lee en la guía de la interfaz anterior (`ojos=0`).
3. **Cebolla morada en el cajón.** Piel morada y etiqueta «Cebolla» en 3D (`pintaMancha` en `demo.js`); la frase larga a 4× la armó D con textos aprobados. Nucléolo más claro en `entrar-celula/sombreadores.js`.
4. **Fotos de la portada** con la platina en −19 mm.
5. **Lo nuevo de F, listo para unir:** cómo resolver el choque está en `docs/para-main.md`.

**Pruebas nuevas:** `probar-muestras.mjs` (las diez en Dibujo, Realista y Foto con los cuatro objetivos, el menú, el vidrio y los textos). Ella, `foto-entrada prueba`, `probar-explorar` y `probar-fotos-ocular` ya están en `suites-cambiadas.mjs`.

**Probado sobre el código final, 0 mal:** práctica completa 80 de 80 a 360, 433, 1920 (alta) y 433 en deluxe; zurdo, 63 de 63; explorar, 17 de 17 a 360, 433 y 1920; entrada, 176 comprobaciones en sus 12 casos, sin corrimiento entre la foto y el 3D; «Foto» en el ocular, 15 de 15; muestras, 25 de 25 a 360, 433 y 1920; interfaz a 360 y 1920: 44 y 36 comprobaciones.

**Sin comprobar:** celular real, Safari, proyector y cómo se oye. No se corrieron `revisar:comodidad` ni `revisar:lectura`, que piden Chrome, ni las pruebas viejas del microscopio (demo-1 a 4, micro-*).

## Siguiente paso
Cuando Gato diga: unir lo de F, armar, repetir la práctica a 360 y 433, y subir sin `[skip ci]`. A main une Gato. Lo que falta y quién lo tiene: `docs/para-main.md`.

**Visto y sin tocar:** en el viaje de la portada, unos cuadros muestran rayitas de tinta sueltas dentro del ocular (la tinta es de G). Con diez laminillas, a 1920 «Cómo se ve» queda abajo en Muestras (F).

## Después, sin empezar
- Regla 8 de Motor en `comodidad/pantalla.mjs`, y probar perillas girando alrededor de su centro.
- F21 de G (La sal), tope 17 de enero. `piezas/la-sal` no se une sin el sí de Gato.
- Pedidos de G al molde y mejoras del kit: en el archivo.

## Decisiones vigentes de Gato
- Nadie une nada sin su sí. Sin main, sin PR, sin forzar. No borrar archivos ni ramas.
- Acomodo ya probado: D lo sube y avisa. Aspecto, textos y formas nuevas: se preguntan.
- No tocar: `kit/cuaderno.js` y `kit/guiame.js` (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- `suites-cambiadas.mjs` da la carpeta de capturas como primer dato: una prueba que espere ahí otra cosa falla solo en GitHub.
- `__demo.ponerEstilo` no apaga «Foto»: el modo se elige en Menú → Muestras, como el alumno. Y un aviso de la pieza se borra si cambia la frase del paso.
- Una página armada trae su propia copia de `kit/ajustes.js`: se usa `ponAjuste` de `letra-grande.mjs`.
- Choques en `armado/`: `git checkout --ours` y `npm run armar`. Si armar no encuentra esbuild, falta `node_modules` en la copia.
- Abrir el menú desde el ocular regresa a la mesa. La prueba de muestras dio todo en verde con 120 imágenes iguales: se descubrió al mirar la hoja, no por el verde.
- `turno.mjs`: la marca debe salir en el comando, y es una ficha por chat.
