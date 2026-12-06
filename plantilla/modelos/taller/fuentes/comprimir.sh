#!/usr/bin/env bash
# Comprime los .glb del garaje-taller con meshopt (gltfpack 1.3.0, MIT, de meshoptimizer).
# Correr DESPUÉS de regenerar con Blender (diorama.py y rincon.py exportan sin comprimir):
#     bash plantilla/modelos/taller/fuentes/comprimir.sh
# -cc: compresión meshopt alta · -kn: conserva nombres de nodos (Cascaron, Cerchas, porton_panel_1…6, Mobiliario,
#   Lonas, cronometro, velocimetro, altimetro, Rincon, ancla_diorama, Diorama, MesaDetalle, Piso_detalle)
# -km: conserva materiales · -ke: conserva extras (intensidad_luz y lightmap; posiciones de los paneles)
# -kv: conserva atributos aunque ningún material los use (el UV «lightmap», TEXCOORD_1, lo usa ver.html).
# Las páginas los leen con GLTFLoader.setMeshoptDecoder (assets/js/vendor/three-r187/addons/libs/).
# Lote 2.10b: gltfpack tira los atributos propios de las mallas viento_<paquete>; rincon.py las exporta aparte
# (fuentes/.viento/<m>-viento.glb) y viento-glb.mjs las vuelve a meter sin cuantizar después de comprimir.
set -e
cd "$(dirname "$0")/.."
for m in garaje-cascaron cerchas porton mobiliario lonas herramientas-tablero herramientas-heroe rincon-mesa mesa-detalle diorama-caida-libre \
         detalle-entrada detalle-herramientas detalle-pizarron detalle-biblioteca detalle-proximamente exterior; do
  if grep -q EXT_meshopt_compression "$m.glb"; then   # ya comprimido: recomprimir acumula error
    echo "$m.glb: ya estaba comprimido (regenéralo con Blender para volver a comprimir)"; continue
  fi
  npx --yes gltfpack@1.3.0 -i "$m.glb" -o "$m.glb" -cc -kn -km -ke -kv
  echo "$m.glb: $(wc -c < "$m.glb") B"
  if [ -f "fuentes/.viento/$m-viento.glb" ]; then node fuentes/viento-glb.mjs "$m.glb" "fuentes/.viento/$m-viento.glb"; fi
done
