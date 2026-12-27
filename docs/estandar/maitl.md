# Maitl: el agarre de todas las piezas (§17.11)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

### 17.11 Maitl: el agarre de todas las piezas (`kit/maitl.js`, encargo de Gato, 15 dic)

Problema en el cel y en la PC: al llevar la cápsula o el tubo a la flama, el objeto se soltaba al levantar el dedo o al
no cumplir una condición; no se podía mover la cámara mientras se sostenía; la profundidad y la altura no se controlaban,
y el movimiento cambiaba con el ángulo de la cámara. Toda pieza donde algo se lleva con la mano usa `crearMano`:

- **Agarre pegado.** Tocar o arrastrar un objeto lo toma y se queda en la mano aunque se levante el dedo. Solo sale de
  ella de dos maneras: bajándolo hasta tocar una **superficie válida**, o con el **gesto de soltar** (doble toque sobre el
  objeto, o el botón «Soltar», que es un `.boton` del tamaño de los demás). Soltarlo en el aire lo deja caer: la página
  decide qué le pasa (`alCaer`).
- **Un dedo lleva, dos dedos son de la cámara.** Con algo en la mano, un dedo en cualquier parte del lienzo lo mueve (el
  objeto conserva su distancia al dedo: no hay que taparlo). Dos dedos giran y acercan la cámara sin soltar. Con mouse:
  botón derecho gira y la rueda acerca.
- **El movimiento sale de la mesa, no de la pantalla.** El dedo es un rayo que se corta con el plano de trabajo
  (horizontal, a la altura de la mano): el mismo recorrido sobre la mesa hace lo mismo desde cualquier ángulo. El objeto
  sigue ese punto a paso de mano (1.2 m/s): con la cámara casi al ras no brinca.
- **Ayudas de profundidad.** Sombra sobre lo que hay debajo y línea vertical hasta ella. Un aro por zona (`zonas`):
  tenue de lejos, ámbar cuando el objeto está encima o debajo, y brillante cuando además está a su altura. **El aro
  no jala en horizontal**: llevarlo hasta ahí es del alumno.
- **La altura va aparte: una flecha pegada al objeto** (Gato, 16 dic: la perilla de la orilla tapaba pantalla y se
  sentía ajena al objeto). Al tomarlo, el objeto sube al plano de trabajo de la tarea (`plano(obj)`). Mientras se
  sostiene lleva al lado una flecha vertical (44 × 68 px, del lado donde no estorba su pinza); arrastrarla lo sube y lo
  baja pegado al dedo (flechas del teclado sobre ella). Un segundo dedo durante ese gesto es de la cámara.
- **Altura de tarea.** Al llegar sobre una zona (alinearse con ella moviendo la mano) el objeto se acomoda **cerca** de
  su altura: a `cerca` m de ella (por omisión su tolerancia + 8 mm; `cerca: false` lo apaga). Queda en ámbar, no
  brillante, y nunca se pone solo en una superficie: el último tramo lo afina el alumno con la flecha, cuya punta
  ámbar dice hacia dónde. Si ya venía cerca, no se mueve; tomar algo que ya está en su zona no lo acomoda.
- **La perilla «Altura» vive solo en «Controles alternativos»**: `alternativos: elemento` es el panel de la página
  donde va; sin él no hay perilla. Nunca suelta en pantalla.
- **Una corrección fina no es un toque:** el gesto que movió el objeto (aunque sean 4 px) no cuenta para el doble toque
  de soltar.
- **Condición rota: avisa y espera.** Si `condicion(obj, …)` regresa un motivo, el objeto tiembla en la mano, el cel
  vibra y la página recibe `alAvisar`. No se suelta ni vuelve a su lugar: se corrige con el mismo gesto (`alCorregir`).
  Bajarlo donde no se puede dejar da el aviso `aqui_no`.
- **Gestos propios de la pieza** (las pinzas con pellizco, «Controles alternativos», teclado): `M.tomar(id)`,
  `M.llevar(x, z)`, `M.altura(h)` y `M.soltar()` mueven el mismo estado. `pasa(ev)` deja pasar a la página el dedo
  que cae en un control suyo (la llave del gas) mientras se sostiene algo.
- **Con `crearCamara`:** se le pasa `camaraKit: CAM`; los dedos que la mano atiende ya no pasan por el agarre de
  cosas chicas ni por la selección con doble toque de §17.4.
- **Pruebas:** `probar-maitl-nucleo.mjs` (node: regresión de cada regla y un «mono» de 60 000 gestos con números raros y
  la página fallando) y `probar-maitl.mjs` (Chrome a 360 × 640, DPR 3, multitoque: regresión de cada punto y dos monos).
  Página de prueba: `interactivos/maitl/`. Una pieza que adopte la mano corre las dos antes de cerrar.

**Tacto real, etapa 1 (19 dic; diseño completo en `docs/maitl-tacto.md`).** La pieza declara datos y Maitl hace el
tacto:

- **`tacto.json` junto a la pieza** (`kit/tacto.js` lo valida al cargar y truena con el renglón malo): cada objeto con
  su `material` (de `kit/datos/materiales-tacto.json`), su `masa_g`, su `forma` y su casa; los estorbos `fijos`; y los
  `controles` con su `friccion` (1 = se detiene al soltarlo, 0 = sigue por inercia). Se pasa con
  `crearMano({ tacto })`: un objeto que no esté en el archivo es error.
- **Lo soltado se queda donde cae y se apoya.** Ya no vuelve solo a su lugar. La página recibe `alCaer(o, { rapidez })`
  y `alPoner(o, sup, { rapidez })` y decide con los umbrales del material (aviso, rotura).
- **Nada atraviesa nada.** Ni al llevarlo, ni al caer, ni al acomodarse en una superficie. Si queda encimado sale
  subiendo a paso de mano, no de un brinco.
- **El peso se siente.** Lo pesado tarda más en seguir al dedo (tabla `peso` de los materiales: 0 s a 10 g, 0.18 s a
  1 kg) y se ladea hasta 4° al arrancar y frenar (no con «reducir movimiento»).
- **Inventario y teletransportes.** Los objetos del `tacto.json` son el inventario: ninguno desaparece ni se duplica.
  Un objeto solo cambia de lugar de golpe con `M.sincronizar(id, { motivo: "reinicio" | "rescate" })`; cualquier otro
  salto queda en `N.teletransportes` y `revisar()` lo reporta. El mono exige inventario conservado y cero
  teletransportes.
- **Vibración:** ajuste `vibracion` (encendido por omisión; se apaga en Ajustes). `vibrar()` del kit ya lo respeta.
