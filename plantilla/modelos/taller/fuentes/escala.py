"""
escala.py — Medidas del cuarto y disposición de todo el taller (Taller Códice Vivo, lote 2.7 «escala de juguete»).

Una sola fuente: los scripts de las piezas leen de aquí el cuarto (10 × 5 m), las alturas y dónde va cada mueble.
«Escala de juguete»: cuarto un poco más chico y muebles al ~130 % (JUGUETE), gorditos: cubiertas gruesas, patas
cortas y robustas, biseles de 3-5 cm. Los DATOS de los instrumentos no cambian (solo el dibujo).
Ejes de Blender (Z arriba): x a lo largo (fondo x = −5, entrada/portón x = +5), y a lo ancho; el muro largo del
fondo está en y = +2.5 (= z −2.5 de three.js). En three: (x, y, z) = (x_b, z_b, −y_b).

Planta (Blender, vista desde arriba con +y al fondo):
    y = 2.5  ┌──────────────────────────── muro del fondo ─────────────────────────────┐
             │ tapanco (biblioteca,   anaquel   banco + tablero de sombras  breakers corcho │
             │ historia) x −5…−3.2                                                    │ portón
             │ escalera →            pizarrón          mesa (lámpara)                  │ (x = +5)
             │ química   robótica                                         llantas      │
    y = −2.5 └ puerta trasera (x = −5) ────────────── frente abierto (casa de muñecas) ─┘
"""
JUGUETE = 1.3                        # tamaño de los muebles y objetos respecto a la escala real

# ---------------------------------------------------------------- cuarto
X0, X1, Y0, Y1 = -5.0, 5.0, -2.5, 2.5      # cara interior de los muros / bordes de la losa
LARGO, ANCHO = X1 - X0, Y1 - Y0
ALTO = 3.0                                  # muros
GRUESO = 0.2
Z_TIRANTE, Z_CUMBRERA = 2.8, 3.4
LARGUERO = (0.09, 0.11)                     # ancho, alto del larguero (cara de abajo en Z_CUMBRERA − 0.11)
Z_GANCHO = Z_CUMBRERA - LARGUERO[1]         # de ahí cuelga la lámpara
CERCHAS_X = [-3.75, -1.25, 1.25, 3.75]
VENTANAS = [-2.0, 0.8, 3.7]                 # claristorio en el muro del fondo (la del centro, arriba del tablero)
V_ANCHO, V_ALTO, V_ALFEIZAR = 1.2, 0.36, 2.5
PUERTA_Y, P_ANCHO, P_ALTO = -2.05, 0.8, 2.05   # puerta trasera (muro x = X0)
CLARO_ANCHO, CLARO_ALTO = 4.0, 2.3         # portón enrollable (muro x = X1)
TAMBOR = (4.45, 2.6, 0.12)                  # x, z del eje y radio
X_PLANO_PORTON = 4.82                       # plano de los paneles cerrados
TAPANCO = (-5.0, -3.2, 0.0, 2.5, 1.6)       # x0, x1, y0, y1, nivel del piso (barandal 0.8 m: abajo del tirante)
BARANDAL = 0.8
ESCALERA_Y = (0.2, 1.0)
PELDANOS, HUELLA = 5, 0.26
ZOCLO = 0.14

# ---------------------------------------------------------------- disposición (Blender x, y)
MESA = (1.6, -0.35)                         # centro de la mesa; la lámpara cuelga sobre su centro
LAMPARA = MESA
BANCO = (0.8, 2.08)                         # centro del banco (fondo 0.8: su espalda toca el muro)
TABLERO = (0.8, 1.75)                       # centro del tablero de sombras (x, z) en el muro del fondo
ANAQUEL = (-2.1, 2.22)
PIZARRON = (-0.85, -1.0, -28)               # x, y, giro (°)
CORCHO = (4.05, 1.65)                       # x, z en el muro del fondo
BREAKERS = (2.85, 1.45)
LLANTAS = (4.15, -2.0)
ROBOTICA = (-2.85, -1.72)                   # centro del banco de robótica
QUIMICA = (-4.5, -0.85)                     # centro de la mesa de química (a lo largo de y)
LIBROS = (-4.1, 2.25)                       # estante de libros en el tapanco
HISTORIA = (-4.75, 0.95)                    # estante de historia (bajo la manta) en el tapanco
MACETAS = [(0.45, "suculenta"), (1.15, "cactus"), (3.45, "sansevieria")]   # x en los alféizares (y = muro del fondo)
# Tablero de sombras: 4 × 3 lugares de 0.8 × 0.45 m; herramientas a 2.1× su tamaño real (antes 1.75×; mismos datos).
TABLERO_TAM = (3.2, 1.35)
ESCALA_HERRAMIENTAS = 2.1

# ---------------------------------------------------------------- zonas (lote 2.8)
# Cada zona tiene su malla de lejos (Mobiliario_<zona>, todas con el atlas mobiliario-luz.webp) y su paquete de cerca
# (detalle-<zona>.glb + detalle-<zona>-luz.webp, gemelo exacto). Las macetas van en la zona de su ventana.
ZONAS = ["entrada", "herramientas", "pizarron", "biblioteca", "proximamente"]
ZONA_DE = {"banco.py": "herramientas", "tablero-sombras.py": "herramientas", "muro.py": "entrada",
           "anaquel.py": "pizarron", "pizarron.py": "pizarron", "llantas.py": "entrada", "lonas.py": "proximamente",
           "tapanco-estantes.py": "biblioteca", "macetas.py": None, "entrada.py": "entrada"}           # None: cada objeto trae su zona
ZONA_MACETA = ["herramientas", "herramientas", "entrada"]                    # maceta 1, 2, 3
LONAS = ["Lona_robotica", "Lona_quimica", "Manta_historia"]                 # lonas.glb partido en 3 mallas
LONA_DE_ZONA = {"proximamente": ["Lona_robotica", "Lona_quimica"], "biblioteca": ["Manta_historia"]}

# ---------------------------------------------------------------- entrada y exterior (lote 2.10b «Entrada estilo Ghibli»)
# Entrada (fuentes/entrada.py, zona «entrada»): objetos con historia y la naturaleza que se mete por el portón.
BICI = (3.95, 2.27)                         # centro de la bici recargada en el muro del fondo (bajo el corcho)
ESCOBA = (4.84, 2.36)                       # pie de la escoba (recargada en la esquina del fondo)
CUBETA = (4.66, -1.30)
CALENDARIO = (2.95, 2.16)                   # x, z del centro en el muro del fondo (arriba de los breakers)
TAPETE = (4.42, -0.35, 0.78, 1.15)          # x, y del centro, largo (x), ancho (y): en el umbral del portón
MACETA_PISO = (4.62, 1.58)
MACETA_COLGANTE = (3.75, 1.25, 2.02)        # x, y, z del fondo de la maceta; cuelga de la cercha de x = 3.75
# Exterior (fuentes/exterior.py, paquete «exterior»): afuera del portón (x > 5.06). Atrás de la línea del muro del
# fondo para no tapar el portón desde la cámara (que mira desde +x, −y).
EXT_Y = (-3.3, 4.4)                         # largo del exterior a lo largo de la calle (y)
COCHERA_X = (X1, 7.2)             # piso de la cochera (al ras de la losa) frente al portón
BANQUETA_X = (7.2, 8.4)                     # banqueta (arriba 6 cm), guarnición y calle
GUARNICION = 0.16
CALLE_X1 = 9.3
BARDA = (X1, 7.05, Y1, Y1 + 0.2, 1.85)      # x0, x1, y0, y1, alto: sigue la línea del muro del fondo
ARBOL = (6.15, 3.75)                        # el árbol del vecino asoma por encima de la barda
POSTE = (7.95, 3.95, 5.2)                   # x, y, alto (en la banqueta)

# ---------------------------------------------------------------- utilidades
def a_three(x, y, z):
    """Blender (x, y, z) → three.js (x, z, −y), redondeado."""
    return [round(x, 4), round(z, 4), round(-y, 4)]
