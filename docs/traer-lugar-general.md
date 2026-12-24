# Traer el lugar por omisión nuevo (para todos los chats)

Encargo de Gato, 24 dic 2026. **Urgente: va antes que lo demás.** El lugar por omisión de Ollin ahora es la **Ciudad de México**:
2240 m, 77.2 kPa, el agua hierve a **92.6 °C** («unos 93 °C» en los textos). Ninguna rama debe volver a subir el lugar anterior.

En tu carpeta, con tu rama limpia (en Git Bash):

```bash
git fetch origin
VIEJO=$(grep '"por_omision"' plantilla/interactivos/kit/ollin/datos/lugares.json | cut -d'"' -f4 | cut -c1-5); echo "$VIEJO"
git cherry-pick 81bb2d5f
npm run armar
git add -A plantilla/interactivos/*/armado && git commit -m "Armados con el lugar por omisión nuevo"
git grep -a -i -l "$VIEJO"
```

- Si `VIEJO` dice `ciuda`, tu rama ya lo trae: no hagas nada.
- La última búsqueda debe salir vacía. Si no, cambia lo que quede y vuelve a armar.
- No uses `git add -A plantilla`: se lleva capturas ajenas sin seguimiento (lo encontró B). Si `npm run armar` cambió algún `index.html`, agrégalo por su nombre.
- Busca también `92.4` y `unos 92` en tus textos y pruebas: ahora son `92.6` y `unos 93`. Recalcula; no ajustes el resultado a mano. Excepción: el `92.4` de la tabla publicada para 2210 m (`docs/referencias/calor.md` y `probar-referencias-calor.mjs`) se queda.
- **No escribas el nombre anterior** en commits, relevos, documentos ni mensajes. No reescribas el historial ni fuerces: eso lo decide Gato.
- Sube solo a tu rama, como siempre.

Lo probé contra cada rama sin cambiarla:

| Rama | Al traerlo |
|---|---|
| `motores/microscopio-seis`, `prototipos/b-el-canal`, `unidades/entrar-celula`, `motores/por-que`, `prototipos/e-probeta` | entra sin choques |
| `piezas/quimica-completa`, `prototipos/C-flama` | choca `docs/plan-mechero-motores.md` (deja lo tuyo con 92.6) y queda `plantilla/modelos/mechero/fuentes/probar-tubo.mjs`: usa `ciudad-de-mexico`, «unos 93 °C» y «unos 2240 m», como en `integracion/ronda-4`; `captura-mechero.mjs` también espera «unos 93 °C» |
| `diseno/pagina`, `prototipos/f-laboratorio-oscuro`, `historia/estilos-3d`, `prototipos/G-casa`, `piezas/separacion-rapida`, `motores/maitl-2` | chocan dos documentos: `git checkout --ours docs/ollin-cambios.md`, `git add docs/ollin-cambios.md` y `git rm docs/ollin-materia.md` (ese no existe en tu rama) |

Si hubo choque, después de resolverlo: `git cherry-pick --continue --no-edit`, y sigue con `npm run armar`.

Las ramas viejas que ya nadie usa no se tocan: qué hacer con ellas lo decide Gato.
