"""Cables con su curva real (catenaria) para postes, acometidas y tendederos."""
import math

from mathutils import Vector


def catenaria(a, b, flecha, n=24):
    """Puntos de una catenaria entre a y b (Vector) que cuelga `flecha` m en el centro (respecto a la cuerda).
    Resuelve el parámetro de la catenaria por bisección; devuelve n+1 puntos para formas.tubo()."""
    a, b = Vector(a), Vector(b)
    d = b - a
    L = math.hypot(d.x, d.y)                   # distancia horizontal
    if L < 1e-6 or flecha <= 0:
        return [a.lerp(b, i / n) for i in range(n + 1)]
    lo, hi = 1e-4, 1e4                          # c: cosh(L/2c)·c - c = flecha
    for _ in range(80):
        c = math.sqrt(lo * hi)
        if c * (math.cosh(L / (2 * c)) - 1) > flecha:
            lo = c
        else:
            hi = c
    pts = []
    for i in range(n + 1):
        t = i / n
        x = (t - 0.5) * L
        caida = c * (math.cosh(x / c) - 1) - c * (math.cosh(L / (2 * c)) - 1)   # 0 en los extremos, −flecha al centro
        p = a.lerp(b, t)
        p.z += caida
        pts.append(p)
    return pts
