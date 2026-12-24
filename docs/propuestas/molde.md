# El molde: una pieza nueva sale de datos, no de código

**Plan de D, 24 dic 2026. Espera el visto bueno de Gato: no se ha construido nada.** Meta: la fábrica lista antes del 17 de enero.

**Recomendación:** que la pieza nueva no traiga código propio. Trae datos, y un solo archivo del kit (`kit/pieza.js`) los convierte en una
pieza que abre. Hoy cada pieza repite entre 650 y 1 500 líneas; un arreglo en una no llega a las otras.

**Primero el mechero.** Gato probó cuatro piezas conectadas (pH, probeta, dinamómetro y termómetro) y no las aprobó: faltan motores, hay
números que no se leen y aburren. Un molde hecho hoy repetiría eso en serie. El mechero de C será la pieza modelo: el molde copia **su**
entrada y su ritmo cuando Gato los apruebe, no los de la plantilla actual.

## Cómo se ve terminado

```
npm run pieza:nueva -- calorimetro-lata --nombre "Calorímetro de lata" --tipo instrumento --sin maitl:"se maneja con botones"
```

Crea la carpeta, y al abrirla ya hay algo que se mueve, se mide, suena y se guarda, en celular, PC y proyector. Trae:

- **Interfaz 1.0**, portada, Guíame, misterio, una predicción, cuaderno y «Ajustes».
- **Los motores que le tocan**, cada uno con un ejemplo mínimo. `motores.json` se escribe solo, y no deja quitar un motor sin su razón.
- **Lo que hoy se reprobó, revisado por la prueba:** falla si falta un motor que le toca, si un número no se lee a 360 px, o si no hay algo
  que mover antes de leer.
- **Su prueba**, ya anotada en GitHub, y su armado hecho. El panel de motores la reconoce desde el primer día.

| Tipo | Motores |
|---|---|
| `instrumento` (3D que se toma con la mano) | los seis |
| `simulador` (3D que se observa y se cambia) | todos menos Maitl |
| `actividad` (tarjetas, casos, decisiones) | Tlamatini, Caquiztli y Amatl |

**Quien la usa solo llena datos:** controles y topes, qué hay en la mesa de Ollin, qué se lee, pasos, misterio, predicciones y colección.
Si algo no cabe en datos, va en `propio.js`, un archivo aparte y opcional. Si dos piezas necesitan lo mismo, eso sube al kit.

## Lo que ya existe y lo que falta

- **Ya existe:** `pieza:nueva` crea una pieza de ejemplo con los seis motores, tres modelos de muestra y su prueba.
- **Falta:** interfaz 1.0, elegir motores, `motores.json`, armarla, anotar su prueba, y pasar a `kit/pieza.js` las 190 líneas que hoy se copian.

## Caminos

| | Se gana | Cuesta |
|---|---|---|
| **A. Mejorar la plantilla que se copia** | Es lo más rápido | Cada pieza queda con su copia: los arreglos se repiten a mano |
| **B. Un archivo compartido y datos (recomendado)** | Un arreglo llega a todas las piezas nuevas | Hay que decidir bien qué cabe en los datos |
| **C. B más un editor en pantalla** | Se llena sin abrir archivos | No cabe antes del 17 de enero |

## Entregas

1. **Hasta el 31 dic:** lo que no depende del diseño: `kit/pieza.js`, el comando, `motores.json`, armado y prueba en GitHub.
2. **Hasta el 6 ene:** la entrada y los primeros 20 segundos del mechero, si Gato ya los aprobó, y los tipos `simulador` y `actividad`.
3. **Hasta el 12 ene:** una pieza real hecha solo con el molde, por un chat que no lo construyó. Lo que se atore se corrige aquí.
4. **Del 13 al 16 ene:** margen. Las piezas que ya existen no se pasan al molde en este plan.

Las fechas son una meta, no una medida: todavía no hay una pieza hecha así para comparar.

## Qué puede salir mal

- **Los datos no alcanzan y todo acaba en `propio.js`.** Por eso la entrega 3 es una pieza real, no otro ejemplo.
- **El mechero tarda en aprobarse.** La entrega 1 avanza sin él; la 2 se recorre, y con ella el 17 de enero. Aviso en cuanto se vea venir.
- **El modelo 3D atrasa a la pieza.** El molde no hace arte: para probarlo se usa una pieza que ya tenga modelo.
- **Salen piezas iguales y vacías.** El comando deja marcado lo que es ejemplo, y la prueba falla mientras siga ahí.

## Decide Gato

1. ¿Camino B?
2. ¿Con qué pieza se estrena? Recomiendo el **calorímetro de lata** (qui-9): ya tiene modelo y datos, Ollin ya sabe de calor, y cubre un
   contenido nuevo.
3. ¿Quién la hace? Recomiendo a B: C sigue con el mechero, y así la prueba alguien que no lo construyó.
