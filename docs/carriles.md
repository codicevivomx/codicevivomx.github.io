# Tablero de carriles

Reglas en [metodo-paralelo.md](metodo-paralelo.md). Máximo 3 carriles a la vez.

Cada carril tiene su propio archivo y **solo edita el suyo** (así dos carriles nunca chocan en el mismo archivo):
lo lee al empezar y lo actualiza al terminar (encargo actual, estado, pedidos al núcleo). Para pedirle algo al
núcleo, se escribe en «Pedidos al núcleo» del archivo propio; el dueño del núcleo contesta en el suyo.
Este índice solo cambia al abrir o cerrar un carril.

| Carril | Tablero | Rama | Carpeta | Puerto |
|---|---|---|---|---|
| A | [carriles/A.md](carriles/A.md) | `demo/microscopio` | `C:\Users\Gato\Documents\biblioteca-infografias` | 8001 |
| B | [carriles/B.md](carriles/B.md) | `biblioteca/catalogo` | `C:\Users\Gato\Documents\biblioteca-B` | 8002 |
| C | [carriles/C.md](carriles/C.md) | `instrumentos/piezas` | `C:\Users\Gato\Documents\biblioteca-C` | 8003 |
| D | [carriles/D.md](carriles/D.md) | `motores/ollin-2` | `C:\Users\Gato\Documents\biblioteca-d` | 8054 (solo suites) |
