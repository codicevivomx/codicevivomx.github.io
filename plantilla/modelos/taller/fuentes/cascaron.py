"""
cascaron.py — Fuente de verdad del cascarón del garaje-taller (Taller Códice Vivo, lote 2.2 «cascarón»).

Solo la pieza (para revisarla):
    blender -b --factory-startup -P plantilla/modelos/taller/fuentes/cascaron.py
Opciones (después de "--"):
    --etapa <muros|ventanas|porton|tapanco|puerta>   construye hasta esa etapa
La salida (garaje-cascaron.glb, horneado, PNG) la hace rincon.py, que llama a construir() de este archivo.

En vivo (MCP de Blender) se ejecuta este mismo archivo con ETAPA en el namespace.
Arma la escena «Taller_cascaron»; no toca otras escenas.

Corte de casa de muñecas: sin techo, sin el muro largo del frente ni el de la entrada.
Ejes de Blender (Z arriba): x a lo largo (fondo x = -6, entrada x = +6), y a lo ancho; el muro largo del
fondo está en y = +3 (= z −3 de three.js). Los muros miden 3.4 m y van por fuera de la losa (20 cm).
  · Muro largo del fondo con 3 ventanas altas (claristorio): centros x = -2.25, 0.75, 3.75; 1.35 × 0.45 m;
    alféizar a 2.6 m. Vidrio «vidrio_ventana» (rincon.py lo hace transparente al hornear y lo pinta de luz).
  · Muro corto del fondo (x = -6) con puerta trasera centrada en y = -2.4 (= z 2.4), 0.85 × 2.1 m, con ventanita.
  · Zoclo de 12 cm en los dos muros.
  · Marco del portón ENROLLABLE en la entrada (x = +6): postes con guías verticales, cabezal, claro de
    4.8 × 2.7 m y tambor arriba (TAMBOR) con sus soportes. Los paneles van aparte (porton.py → porton.glb).
  · Tapanco en el fondo: x de -6 a -3.6, y de 0 a 3, piso a 2.1 m, 2 postes, barandal en los dos lados
    abiertos y escalera de 6 peldaños que baja hacia +X junto a y = 0.6 (= z −0.6).
"""
import bpy, os, sys, importlib

sys.dont_write_bytecode = True
try:
    AQUI = os.path.dirname(os.path.abspath(__file__))
except NameError:
    AQUI = os.getcwd()
if AQUI not in sys.path:
    sys.path.insert(0, AQUI)
import comun
importlib.reload(comun)

ETAPAS = ["muros", "ventanas", "porton", "tapanco", "puerta"]
ALTO, GRUESO = 3.4, 0.2
X0, X1, Y0, Y1 = -6.0, 6.0, -3.0, 3.0          # cara interior de los muros / bordes de la losa
VENTANAS = [-2.25, 0.75, 3.75]
V_ANCHO, V_ALTO, V_ALFEIZAR = 1.35, 0.45, 2.6
PUERTA_Y, P_ANCHO, P_ALTO = -2.4, 0.85, 2.1
CLARO_ANCHO, CLARO_ALTO = 4.8, 2.7
TAMBOR = (5.45, 3.30, 0.12)                       # x, z del eje y radio (porton.py enrolla ahí los paneles)
TAPANCO = (-6.0, -3.6, 0.0, 3.0, 2.1)            # x0, x1, y0, y1, nivel del piso
ESCALERA_Y = (0.2, 1.0)                          # ancho de la escalera (centrada en y = 0.6)
PELDANOS, HUELLA = 6, 0.28
ZOCLO = 0.12


def muros(P, n):
    m = dict(mat_canto="muro", sin=("+y",))       # cara de afuera fuera; arriba = «corte» (el remate de la maqueta)
    yA, yB = Y1, Y1 + GRUESO
    # Muro largo del fondo: abajo y arriba de las ventanas completos; entre ventanas, los machones.
    P.rango(X0 - GRUESO, X1, yA, yB, 0, V_ALFEIZAR, "muro_canto", **m)
    P.rango(X0 - GRUESO, X1, yA, yB, V_ALFEIZAR + V_ALTO, ALTO, "corte", **m)
    bordes = [X0 - GRUESO] + [b for c in VENTANAS for b in (c - V_ANCHO / 2, c + V_ANCHO / 2)] + [X1]
    for k in range(0, len(bordes), 2):
        P.rango(bordes[k], bordes[k + 1], yA, yB, V_ALFEIZAR, V_ALFEIZAR + V_ALTO, "muro_canto", **m)
    # Muro corto del fondo (x = -6) con el hueco de la puerta.
    m = dict(mat_canto="muro", sin=("-x",))
    xa, xb = X0 - GRUESO, X0
    p0, p1 = PUERTA_Y - P_ANCHO / 2, PUERTA_Y + P_ANCHO / 2
    P.rango(xa, xb, Y0, p0, 0, ALTO, "corte", **m)
    P.rango(xa, xb, p1, Y1, 0, ALTO, "corte", **m)
    P.rango(xa, xb, p0, p1, P_ALTO, ALTO, "corte", **m)
    # Zoclo.
    P.rango(X0, X1, Y1 - 0.015, Y1, 0, ZOCLO, "zoclo", sin=("+y", "-z"))
    P.rango(X0, X0 + 0.015, Y0, p0, 0, ZOCLO, "zoclo", sin=("-x", "-z"))
    P.rango(X0, X0 + 0.015, p1, Y1 - 0.015, 0, ZOCLO, "zoclo", sin=("-x", "-z"))


def ventanas(P):
    for c in VENTANAS:
        x0, x1 = c - V_ANCHO / 2, c + V_ANCHO / 2
        z0, z1 = V_ALFEIZAR, V_ALFEIZAR + V_ALTO
        ym = Y1 + GRUESO / 2
        e, f = 0.045, 0.05                                   # ancho y fondo del marco
        P.rango(x0, x1, ym - f / 2, ym + f / 2, z0, z0 + e, "esmalte")
        P.rango(x0, x1, ym - f / 2, ym + f / 2, z1 - e, z1, "esmalte")
        P.rango(x0, x0 + e, ym - f / 2, ym + f / 2, z0 + e, z1 - e, "esmalte")
        P.rango(x1 - e, x1, ym - f / 2, ym + f / 2, z0 + e, z1 - e, "esmalte")
        P.rango(c - 0.02, c + 0.02, ym - f / 2, ym + f / 2, z0 + e, z1 - e, "esmalte")          # parteluz
        P.rango(x0 + e, x1 - e, ym - 0.004, ym + 0.004, z0 + e, z1 - e, "vidrio_ventana")
        P.rango(x0 - 0.04, x1 + 0.04, Y1 - 0.06, Y1, z0 - 0.035, z0, "muro_canto", mat_canto="muro")  # alféizar


def porton(P):
    h = CLARO_ANCHO / 2
    for s in (-1, 1):
        y0, y1 = sorted((s * h, s * (h + 0.2)))
        P.rango(5.86, 6.06, y0, y1, 0, CLARO_ALTO + 0.25, "metal_oscuro", bisel=0.006, sin_abajo=True)   # poste
        r0, r1 = sorted((s * (h - 0.06), s * (h + 0.0)))
        P.rango(5.74, 5.80, r0, r1, 0, CLARO_ALTO + 0.12, "metal")                        # guía vertical
        ys = sorted((s * (h + 0.03), s * (h + 0.09)))
        P.rango(TAMBOR[0] - 0.05, 5.86, ys[0], ys[1], TAMBOR[1] - 0.06, TAMBOR[1] + 0.06, "metal_oscuro")  # soporte
    P.rango(5.86, 6.06, -h - 0.2, h + 0.2, CLARO_ALTO, CLARO_ALTO + 0.25, "metal_oscuro", bisel=0.006)  # cabezal
    tx, tz, tr = TAMBOR
    P.tronco((tx, -h, tz), tr, tr, CLARO_ANCHO, 16, "metal_oscuro", eje="Y")                           # tambor
    P.tronco((tx, -h - 0.06, tz), 0.03, 0.03, CLARO_ANCHO + 0.12, 8, "metal", eje="Y")                 # eje


def tapanco(P):
    x0, x1, y0, y1, nivel = TAPANCO
    P.rango(x0, x1, y0, y1, nivel - 0.12, nivel, "madera_oscura", mat_canto="madera_canto")
    P.rango(x0, x1, y0, y0 + 0.14, nivel - 0.32, nivel - 0.12, "madera_canto")              # vigas de borde
    P.rango(x1 - 0.14, x1, y0, y1, nivel - 0.32, nivel - 0.12, "madera_canto")
    for y in (y0 + 0.07, y1 - 0.1):                                                        # 2 postes
        P.rango(x1 - 0.14, x1, y - 0.07, y + 0.07, 0, nivel - 0.32, "madera", sin_abajo=True)
    # Barandal (0.95 m): lado y = 0 completo; lado x = -3.6 con el hueco de la escalera.
    top, med = nivel + 0.95, nivel + 0.5
    for x in (x0 + 0.05, -5.2, -4.4, x1 - 0.03):
        P.rango(x - 0.03, x + 0.03, y0, y0 + 0.06, nivel, top, "madera")
    P.rango(x0, x1, y0, y0 + 0.06, top - 0.05, top, "madera")
    P.rango(x0, x1, y0 + 0.01, y0 + 0.05, med - 0.02, med + 0.02, "madera")
    e0, e1 = ESCALERA_Y
    for y in (e1 + 0.03, 1.8, 2.6, y1 - 0.03):
        P.rango(x1 - 0.06, x1, y - 0.03, y + 0.03, nivel, top, "madera")
    P.rango(x1 - 0.06, x1, e1, y1, top - 0.05, top, "madera")
    P.rango(x1 - 0.05, x1 - 0.01, e1, y1, med - 0.02, med + 0.02, "madera")
    # Escalera: 6 peldaños bajando hacia +X (7 contrahuellas de 0.3 m).
    sube = nivel / (PELDANOS + 1)
    pie = x1 + (PELDANOS + 1) * HUELLA
    for y in (e0 + 0.025, e1 - 0.025):
        P.viga((pie, y, 0.0), (x1, y, nivel - 0.02), 0.05, 0.24, "madera_canto")             # zancas
    for k in range(1, PELDANOS + 1):
        xa = pie - k * HUELLA
        P.rango(xa - HUELLA, xa, e0 + 0.05, e1 - 0.05, k * sube - 0.04, k * sube, "madera", mat_canto="madera_canto")


def puerta(P):
    p0, p1 = PUERTA_Y - P_ANCHO / 2, PUERTA_Y + P_ANCHO / 2
    P.rango(X0 - 0.07, X0 - 0.03, p0, p1, 0, P_ALTO, "puerta", sin=("-x",))                 # hoja
    P.rango(X0 - 0.03, X0 - 0.024, PUERTA_Y - 0.16, PUERTA_Y + 0.16, 1.45, 1.85, "vidrio_puerta")   # ventanita
    for a, b in ((PUERTA_Y - 0.19, PUERTA_Y - 0.16), (PUERTA_Y + 0.16, PUERTA_Y + 0.19)):
        P.rango(X0 - 0.03, X0 - 0.015, a, b, 1.42, 1.88, "esmalte")
    for z0, z1 in ((1.42, 1.45), (1.85, 1.88)):
        P.rango(X0 - 0.03, X0 - 0.015, PUERTA_Y - 0.19, PUERTA_Y + 0.19, z0, z1, "esmalte")
    P.rango(X0 - 0.03, X0 + 0.02, p1 - 0.12, p1 - 0.05, 0.98, 1.02, "metal")                # jaladera
    for a, b in ((p0 - 0.07, p0), (p1, p1 + 0.07)):                                          # marco
        P.rango(X0, X0 + 0.025, a, b, 0, P_ALTO + 0.07, "esmalte")
    P.rango(X0, X0 + 0.025, p0 - 0.07, p1 + 0.07, P_ALTO, P_ALTO + 0.07, "esmalte")


def construir(col, etapa=ETAPAS[-1]):
    n = ETAPAS.index(etapa)
    P = comun.Pieza()
    muros(P, n)
    if n >= 1:
        ventanas(P)
    if n >= 2:
        porton(P)
    if n >= 3:
        tapanco(P)
    if n >= 4:
        puerta(P)
    return P.objeto("Cascaron", col)


def main():
    etapa, _ = comun.leer_args(ETAPAS)
    sc = comun.preparar_escena("Taller_cascaron")
    col = comun.coleccion(sc, "Taller_cascaron")
    ob = construir(col, etapa)
    info = {"etapa": etapa, "triangulos": comun.triangulos(ob)}
    print("CASCARON", info)
    return info


if not globals().get("SOLO_DEFINIR"):
    RESULTADO = main()
