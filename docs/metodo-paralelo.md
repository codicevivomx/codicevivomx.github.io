# Trabajo en paralelo (carriles)

Cómo trabajan varias sesiones de Claude Code a la vez sin pisarse. El tablero con quién hace qué está en
[carriles.md](carriles.md).

## Reglas

1. **Una sesión = un carril = una carpeta (worktree) = una rama.** Nunca dos sesiones en la misma carpeta.
   Cada carril abre su propia ventana de VS Code en su carpeta.
2. **Cada carril solo toca sus archivos** (columna «archivos que posee» del tablero).
3. **El núcleo compartido tiene UN dueño** (hoy, el carril A):
   - `plantilla/interactivos/kit/` (`tema.css`, `tema.js`, `npr.js`, `sonido.js`, `demo.css` y los módulos del kit)
   - `docs/estandar-instrumentos.md`
   - el kit (`plantilla/modelos/kit/`) cuando exista

   Los demás carriles lo usan tal cual. Si necesitan un cambio, lo piden en «Pedidos al núcleo» de su
   archivo del tablero; el dueño lo hace en su carril y llega a todos por main.
4. **Tablero:** `docs/carriles.md` es el índice; cada carril tiene su archivo `docs/carriles/<carril>.md` y solo
   edita el suyo. Lo lee al empezar y lo actualiza al terminar (encargo actual, estado, pedidos al núcleo).
5. **Entrega por PR a main.** Gato fusiona uno a la vez. Tras cada fusión, los demás carriles traen main
   (`git merge main` en su rama) antes de su siguiente encargo.
6. **Puertos y carpetas temporales de prueba separados:**

   | Carril | Puerto | Carpeta temporal de pruebas |
   |---|---|---|
   | A | 8001 | `%TEMP%\carril-A\` |
   | B | 8002 | `%TEMP%\carril-B\` |
   | C | 8003 | `%TEMP%\carril-C\` |

   Los scripts de prueba toman el puerto de la variable `PUERTO` (y usan `PUERTO + 1336` para Chrome sin pantalla).
7. **Pruebas:** cada carril corre su grupo de pruebas mientras trabaja; la suite completa de su carril, antes del PR.
8. **Máximo 3 sesiones a la vez.** Commits pequeños (uno por tarea). **Sin push**: el push, el PR y la fusión los
   hace Gato.

## Al empezar una sesión

1. Abrir la carpeta del carril (no otra).
2. Leer `docs/carriles.md` (índice) y el archivo propio en `docs/carriles/`; si hubo fusiones, `git merge main`.
3. Leer los docs que pide `CLAUDE.md`.

## Al terminar

1. Commit(s) en la rama del carril.
2. Actualizar el archivo propio en `docs/carriles/` (estado y lo que queda pendiente).
3. Si el trabajo está listo, avisar a Gato para el PR.

## Crear un carril nuevo

```
git worktree add ..\biblioteca-X -b <rama> main
```

Luego agregar su fila al tablero (carpeta, rama, archivos que posee, puerto).
