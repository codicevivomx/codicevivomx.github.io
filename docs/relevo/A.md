# Relevo · carril A (25 dic 2026, noche)
## Quién soy
- Chat A: Maitl, Tlahcuilo, Caquiztli, el microscopio y Yollotl. Español de México, corto. El asunto de cada commit termina con `[skip ci]`.
- Manda `Documents/CLAUDE.md`, luego `amoxtli-reunion/FABRICA.md` y el último mensaje de Gato.
- **Carpetas:** `biblioteca-a-manos` (rama `motores/blanco-frio`) y `biblioteca-maitl-2` (rama `motores/reposo-nitido`). El `node_modules` de la primera es un
  enlace al de `biblioteca-infografias`: no borrarlo. En `biblioteca-infografias` no se trabaja; `css-prensa.txt` y `capturas-sonido/` nunca se agregan.
## Encargo vigente (25 dic, noche)
- Fábrica abierta el 31 dic (margen al 3 ene) y probada el 6 ene. D pasa primero en Chrome; después C, E y B; luego G. Lo mío, al final.
- Turnos de menos de 10 minutos y una sola cosa. Si algo falla, solo ese paso. Nada nuevo en las cinco piezas.
- Yollotl sigue, sin detener la fábrica y sin Chrome mientras se pueda.
- En pausa hasta el 26 feb: personajes, laboratorios oscuros, idea nueva del mechero y la casa. Nadie borra archivos.
## Blanco frío (`motores/blanco-frio`)
- **Aprobado por Gato** en microscopio, balanza, mechero y estereoscopio. Colores en `kit/pintura.js`.
- Ajuste pedido: contorno de la balanza más marcado en ligera y alta (Tlahcuilo 1.11.0, `marcarContorno`). Deluxe no cambia.
- **Lo une D** en un solo commit, después de las cinco piezas y antes de las capturas finales.
- Al unir: conservar la línea «sal» de `balanza/muestras.js` de C (`99d4b682`). Sombra en la mesa: balanza `sol: SOL`; mechero `sol: SOL, piso: 0`.
- Contorno de deluxe en PC sin quiebres (`kit/tinta.js`): a 1920 costó de 1 a 1.7 ms en estereoscopio y nada en microscopio. Sin medir en una PC sencilla.
- Sin ver: celular real, proyector y Safari.
- C acerca la cámara en «Brazos» y enciende `reposoNitido`, después de que su balanza pase y D la una.
- Antes y después del contorno: `amoxtli-reunion/blanco-frio/contorno-antes-despues.png`, enviado a Gato el 25 dic. Falta su respuesta.
## Sonidos por objeto (`motores/caquiztli-objetos`, `5abd150c`)
- Encargo: a Gato no le gustan los sonidos de la probeta. Solo ella hasta que apruebe; las demás piezas no cambian.
- Carpeta `biblioteca-caquiztli` (su `node_modules` también es un enlace: no borrarlo). Qué cambió: `docs/caquiztli-cambios.md` y `docs/sonido.md` §0.1 de esa rama.
- Página para oírlos: `interactivos/oir-probeta/`; en un solo archivo, `amoxtli-reunion/sonidos-probeta/oir-sonidos-probeta.html`. Enviada a Gato el 25 dic. **Falta que decida.**
- Pasan `probar-oir` (Chrome), `revisar:objetos` y `revisar:sonido`. Nadie los ha oído. Sin probar: celular real, Safari, bocina de salón.
- La liga es calculada: no hay una grabada. Freesound, BigSoundBank, Kenney y OpenGameArt no permiten que un programa baje audio; lo nuevo lo graba o lo baja Gato.
- Los armados de las demás piezas no se rehicieron a propósito: `armar:revisar` sale atrasado ahí y D los rehace al unir.
- Si aprueba, pedirle a E: pasar `aire` en `vierte.js` y un evento de interfaz para la respuesta equivocada en `practica.js` (hoy usa `vidrio.toca`).
## Cuadro nítido en reposo (`motores/reposo-nitido`, `0eefc638`)
- D lo une después de sus piezas. Luego Yollotl lo toma como suyo, sin dejar dos copias.
- La prueba del termómetro se retiró de la fila el 25 dic para ceder el turno: **sin correr.** Copia lista en `biblioteca-maitl-2/node_modules/.wt-ter`.
  Mientras el agua se enfría dibuja unas 5 veces por segundo: es probable que ahí no entre.
- Pendiente: repintar la pieza completa (`pinta()` de D). Hasta entonces no se combina con «La aguja, de cerca».
## Yollotl (`motores/yollotl`, `docs/yollotl.md`)
- Solo diseño, con las mediciones de B, D y F. **Sin código: falta que Gato apruebe la hoja.**
## Pendientes
1. Cuando D dé el commit de `pintarZona(cam, lado)` y `dibujar(escena, camara, lado)`, unirlo a `tinta.js` y `tlahcuilo.js`; `lado` entra en la cuenta del doble.
2. Microscopio: que no dibuje quieto (`demo.js`, `cuadro`). Después de la muestra.
3. `menisco_cm` de E (`a1601de4`): no copiar hasta que Gato apruebe la probeta.
4. Paquete de la USB: se vuelve a armar antes de entregar una (`empaquetar-usb.mjs`). El LEEME ya dice Amoxtli; el paquete no se ha rehecho.
5. Pedidos de B y G a Tlahcuilo (materiales propios, contorno más ligero, fondo del vidrio): después de Yollotl.
6. Agua 3D: la mía se ve peor que `kit/agua-recipiente.js` y va más lenta; vive en `motores/microscopio-seis`. Maitl etapa 6: sin empezar.
## Sin uso, para la lista de Gato (nada borrado)
- Copias de prueba en `biblioteca-infografias/node_modules/`: `.wt-bal`, `.wt-mec`, `.wt-est`. En `biblioteca-maitl-2/node_modules/`: `.wt-ter`. En la carpeta temporal del chat: `pro` y `yol`. No se suben.
- `AppData/Local/Temp/carril-A/antes/`, las copias `wt-*` viejas (con respaldo en `respaldo/a-wt-*`) y las ramas de prueba.
- `kit/interfaz/`, `copiar-interfaz.mjs` y el guion «interfaz», en las ramas que los traen. Respaldo: `respaldo/a-interfaz-1.0-24dic`.
## Decisiones vigentes
- Solo mi rama: sin main, sin forzar, sin PR, sin `integracion/ronda-*`. Congeladas: `motores/maitl-2`, `motores/tlahcuilo-retoques`, `motores/microscopio-unidad`.
- No tocar: `kit/ollin/`, `suites-cambiadas.mjs`, `revisar-motores.mjs`, `bateria-base.mjs` (D); `kit/cuaderno.js`, `kit/guiame.js` (E); piezas de otros;
  `crearGiro` de `kit/gestos.js`. El candado de Chrome no se copia, no se cambia y no se salta.
- Una ficha por chat y una sola espera viva. Si existe `Documents/pc-ocupada.txt`, nada pesado. Blender en pausa. Si C: baja de 20 GB, detenerse y avisar.
- Decisiones de Gato: al final del mensaje, bajo «DECISIÓN PARA GATO», con recomendación.
## Errores que ya costaron tiempo
- No editar fuentes de una carpeta con ficha en la fila.
- Archivos con CRLF: editar con node y exigir una sola aparición.
- Con `MSYS_NO_PATHCONV=1`, rutas `C:/…`, nunca `$PWD`.
- `?fuente` abre el código sin armar: hace falta en copias con el armado en conflicto.
- Los materiales de la balanza de C llevan `balanza_` delante: los patrones de color aceptan prefijo.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<expresión>" "<comando>"`; `--estado` enseña la fila.
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`.
- Fotos: `captura-pintura.mjs <pieza> [carpeta]` (`RAIZ`, `NIVELES`, `ANCHOS`, `EXTRA`, `SOLO=1`). Quedan en `AppData/Local/Temp/carril-A/`.
