# Relevo del carril C (31 dic 2026, noche)

Soy el chat C de Amoxtli: objetos 3D y manos. Responder en español de México, corto. Lo anterior, completo, al final de `archivo/C.md` (buscar solo lo que pida el encargo).

## Lo último: que lo que se lleva no atraviese los dedos (ENTREGADO, falta Gato)
- **Rama** `piezas/oficio-manos` = `f6e74778`, carpeta `biblioteca-C-pin`. Hoja para A: `amoxtli-reunion\comodidad\C-posturas-para-A.md`. Medidas y fotos: `comodidad\c\dos-sentidos\`.
- **Los 9.4 mm de la laminilla no existían.** La grabadora de `viaje-mano.mjs` redondeaba las matrices a 6 decimales y corría los objetos hasta 8 mm. Corregida (`3c7b986e`), con prueba. La lista vieja de `C-viaje-de-la-mano.md` no vale; lleva aviso arriba.
- **Postura `laminilla`: sin cambios.** 0.00 mm en el vidrio, por las orillas, muestra a la vista. Izquierda: punto `[-0.0398, 0.0006, 0]`.
- **Medidores en los dos sentidos:** `medir-oficios.mjs` (`OTRA=1`, `NIVEL=`, `LADO=`, `DETALLE=1`) y `medir-recorrido.mjs`. 27 medidas por malla, ninguna falla.
- **Única postura que cambió:** diafragma (la caja entraba 5.6 mm en la palma; ahora 0.62). Tapa más la platina: espera el sí de Gato.

## Falta
- **De A:** la laminilla al dejarla (mano → platina 14.4 mm): soltar a 17 mm de alto y salir hacia +x; gotero y papel; entrada y salida en el ocular.
- **De C:** el guion `papel` de `viajes/microscopio-demo.mjs` ya no encuentra el papel en la versión nueva de A (`341b2b2b`): ajustarlo y volver a grabar cuando A corrija.
- **Después del domingo:** volver a medir las posturas de probeta, pH, balanza, mechero y separación. Lista al final de la hoja de A.

## Sin comprobar
- La práctica de A con el diafragma nuevo. Deluxe. El cambio de tornillo en el ocular con la malla alta y el medidor nuevo (en ligera, 0.23 mm). La Moto real. `gota-dedo-zurdo` se grabó, pero no se midió.

## Errores de hoy que no hay que repetir
- Una medida rara se comprueba por otro camino antes de dársela a otro chat.
- Las mallas se miden por parte entera, nunca por material: quedan abiertas y exageran.
- Una postura que mide bien puede verse mal: siempre foto desde los ojos del alumno.
- Un turno dura 15 minutos como máximo: fotos en tandas.

## Pendiente de antes
- Cable enchufado (`b4a81fba`): falta que Gato le diga a A que lo ponga; no copiar mis `.glb`.
- Pintura suave, noche del 27 dic, botella, fallas conocidas, ramas y comandos: en `archivo/C.md`.
