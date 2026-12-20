# Revisión de `docs/sonido.md` (Caquiztli) · por el carril B

Revisé `docs/sonido.md` en `origin/demo/microscopio` (commit `7b98b66`) frente al cambio de Gato del 17 dic:

> **El motor elige los sonidos solo, por material y acción; Gato solo veta.**

El diseño de A sirve casi entero. Las reglas 1, 3 y 4 (eventos con nombre, continuos que salen de Ollin, la suite
que castiga los cruces) no cambian. La regla 2 sí se invierte, y con ella el catálogo (§3.2), la sala y una parte de
la revisión estática. Abajo va lo que hay que cambiar, por orden de gravedad. Solo reviso; no toqué nada de A.

## 1. Lo que se invierte (bloquea: hay que reescribir §2.2 y §3.2)

**1.1 El catálogo deja de ser «evento → archivo».**
Hoy cada evento (`mechero/cerillo.prende`) apunta a un archivo, que alguien eligió.
Con el cambio, el evento dice **qué pasó** (acción) y **con qué** (objeto). El objeto sabe de qué es (material), y el
motor busca en una tabla **material × acción → familia de sonidos**.

Propuesta de forma, para que A la ajuste:

```json
// kit/sonidos/materiales.json  (la tabla del motor; la escribe un carril, no Gato)
{
  "vidrio":    { "toma": "vidrio-toma-*", "pone": "vidrio-asienta-*", "cae": "vidrio-golpe-*", "raspa": "vidrio-raspa-*" },
  "metal":     { "toma": "metal-toma-*",  "pone": "metal-asienta-*",  "cae": "metal-golpe-*", "gira": "metal-rosca-*" },
  "porcelana": { "pone": "porcelana-asienta-*", "cae": "porcelana-golpe-*" },
  "plastico":  { "…": "…" },
  "_comun":    { "toma": "roce-mano-*" }          // respaldo si el material no tiene esa acción
}
// kit/sonidos/vetos.json  (lo único que escribe Gato)
{ "vetos": [ { "archivo": "vidrio-golpe-3", "fecha": "2026-12-20", "nota": "suena a plato" },
             { "regla": "porcelana/raspa", "fecha": "2026-12-20" } ] }
```

- `elegido` desaparece. Su lugar lo ocupa `vetos.json`. La regla «ningún carril cambia un `elegido`» se vuelve
  **«ningún carril quita un veto»**. `revisar-sonidos.mjs` compara contra `main`, igual que A proponía.
- Se veta en dos niveles: un **archivo** (ese golpe de vidrio suena mal) o una **regla** completa (porcelana que raspa
  no debe sonar). Si se veta el único archivo de una regla, la regla cae al respaldo `_comun` o al silencio. Nunca a
  otro material.
- `igual_que` sobra: si el cerillo del mechero y el de separación son ambos `madera/raspa`, suenan igual por
  construcción.
- La regla de hoy («dos objetos no comparten archivo», 12 dic) **choca** con el cambio. Dos vasos de vidrio que caen
  deben sonar a la misma familia. Hay que preguntarle a Gato si esa regla se retira. Propongo cambiarla por «dentro de
  una familia, no repetir el mismo archivo dos veces seguidas» (ver 2.3).

**1.2 Los eventos cambian de nombre: de «cosa.hecho» a «objeto + acción».**
`S.suena("cerillo.prende")` sigue teniendo sentido para los hechos que no dependen de material (prende, aviso, paso
hecho). Pero el grueso de lo que se oye en una mesa son **contactos**: tomar, poner, caer, golpear, raspar, rodar,
enroscar, encajar, verter. Para esos propongo:

```js
S.contacto("pinza", "cierra", { fuerza: 0.4, contra: "portaobjetos" });
// el motor: material(pinza)=metal, material(portaobjetos)=vidrio → metal-contra-vidrio/golpe
```

Conviene que la lista de **acciones** sea cerrada y del kit (unas 12), no que cada pieza invente la suya. Si no, la
tabla material × acción nunca se llena.

**1.3 La sala de sonidos pasa a ser sala de vetos.**
Ya no sirve para que Gato **elija** un candidato por evento, sino para **oír lo que el motor eligió** y vetar. La idea
de A de oírlo «en su contexto» (reproducir el paso de la práctica) sigue siendo lo mejor del diseño; solo cambia el
botón: «Vetar este», «Vetar la regla», «Deshacer veto».
Además, la sala debe poder recorrer **por material** (todos los golpes de vidrio seguidos). Así es como un oído
detecta que uno desentona.

## 2. Lo que falta (hay que agregarlo a §3)

**2.1 De qué es cada objeto.**
§6.4 dice que «Ollin ya lo sabe para los que tienen física». Lo revisé: en la rama de A, los materiales solo aparecen en
`kit/ollin/datos/termico.json` y `termico.js`, es decir, solo para el cálculo térmico de recipientes. Maitl no conoce
materiales, y las piezas tampoco los declaran. Propongo:
- Cada objeto agarrable declara `material` en el mismo lugar donde Maitl lo registra. Uno solo, el de la parte que
  toca (un mechero es metal; su manguera, hule).
- Si falta, el material es `"_comun"` y la revisión estática lo lista como pendiente. No falla salvo con `--estricto`,
  igual que los `null` de A.
- Ollin y Caquiztli leen **el mismo** campo. Que no haya dos tablas de materiales.

**2.2 Dos materiales que se tocan.**
Vidrio contra metal no suena a vidrio ni a metal. Reglas simples, en este orden:
1. Si existe `metal-contra-vidrio/<acción>`, se usa.
2. Si no, el **más duro y ligero** manda el timbre (vidrio > metal > porcelana > plástico > madera > hule > tela),
   con el volumen del más pesado.
3. Si uno de los dos es blando (hule, tela, la mesa con tapete), se baja 6 dB y se recorta el agudo.

La **mesa** también es material: la misma pinza no suena igual sobre la mesa de laboratorio que sobre el tapete. Eso
pide que Maitl diga contra qué se apoyó el objeto.

**2.3 Variación sin azar.**
Elegir «solo» un archivo de la familia necesita azar, pero A pide (con razón) que el registro sea **determinista**.
Propongo una semilla por evento: `hash(evento, número de vez que ocurre en la práctica)` → índice en la familia, sin
repetir el anterior. El registro guarda el archivo elegido, y dos corridas iguales oyen lo mismo. Así la suite puede
seguir comparando.

**2.4 La fuerza también elige, no solo sube el volumen.**
Con un solo archivo por evento, `fuerza` solo cambiaba la ganancia. Con familias, el motor puede tener `*-suave-*` y
`*-fuerte-*` y elegir por umbral (`fuerza < 0.35` → suave). Un vaso que se asienta y uno que se azota no son el mismo
sonido más fuerte.

**2.5 Qué revisa la suite con vetos.**
Agrego a §3.5:
6. **Ningún sonido vetado suena**. El registro lo marca con `motivo: "vetado"` y la suite falla si un vetado tiene
   `sono: true`.
7. **Ningún objeto que suena sin material** (`_comun`) en una pieza marcada como terminada.

`revisar-sonidos.mjs` debe agregar una lista nueva: **combinaciones material × acción que alguna pieza emite y no
tienen familia** (o la tienen toda vetada). Eso es lo que hay que conseguir, CC0, antes de cerrar una pieza.

## 3. Lo que sigue igual (bien como está)

- Eventos declarados, emitidos solo donde cambia el estado (§3.1). La pieza no elige archivo ni volumen: el cambio de
  Gato lo vuelve todavía más cierto.
- Continuos que salen de la vista de Ollin con `curva` y `tono` (§3.3). Esos no son «material × acción», sino
  «fenómeno»: flama, hervor, gas. Propongo que se queden en su propia tabla (`fenomenos.json`) y que **también** se
  puedan vetar.
- Clases y cruces (§3.4), registro en anillo con el reloj de Ollin (§3.5), arranque apagado, limitador único.
- El piloto en el mechero (§5) sigue siendo buena idea. Además tiene cuatro materiales (metal, hule, madera del
  cerillo y vidrio del recipiente), así que prueba bien la tabla.

## 4. Respuestas que el cambio ya da a las preguntas de §6

| # | Pregunta de A | Con el cambio de Gato |
|---|---|---|
| 4 | ¿Maitl suena por material o uno solo? | **Por material**: es justo lo que pide Gato. Hace falta 2.1. |
| 1 | ¿La vibración en el catálogo? | Sigue abierta, pero ahora tiene un lugar natural: la tabla de materiales puede traer el patrón de vibración por material y acción (el vidrio, corto y seco; el metal, más largo). |
| 2, 3 | Reloj acelerado y cola de avisos | El cambio no las toca; siguen para Gato. |

## 5. Lo que toca a «Ajustes» (lo diseña B en `docs/ajustes.md`)

- «Sonido» en Ajustes: encendido, volumen y, **solo para Gato** (con `?sala` o desde el modo autor), la entrada a la
  sala de vetos. El alumno y el maestro no vetan. Si lo hicieran, cada salón sonaría distinto y la suite dejaría de
  servir.
- Lo que el usuario sí puede decidir es por **clase**: apagar efectos y dejar avisos, o al revés (útil en el proyector
  del salón). Eso es una preferencia de este aparato y vive en el almacén de A (`kit/ajustes.js`), no en `vetos.json`.

## 6. Orden sugerido para A (cambia el §5 de su documento)

1. `materiales.json` + `vetos.json` y una prueba en node: con semilla fija, misma secuencia; vetado → nunca suena.
2. `material` en los objetos de Maitl del mechero (piloto) y `S.contacto()`.
3. Sala de vetos por material y en contexto.
4. Revisión estática: combinaciones sin familia y vetos intactos contra `main`.
5. Resto de las piezas.

Tiempo de esta revisión: unos 25 min. Pregunta abierta para Gato: **¿se retira la regla «cada objeto su sonido, sin
reciclar» (12 dic)?** Con el motor por material, ya no se puede cumplir tal como está escrita.
