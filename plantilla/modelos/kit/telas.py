"""Telas (esqueleto): lonas, trapos y cortinas con simulación de tela horneada a malla.

Pendiente de construir y probar en el laboratorio antes de usarse en una zona. Idea: plano subdividido con grupo
«amarres», modificador Cloth con colisión contra lo que cubre, simular N cuadros en segundo plano, aplicar el
modificador en el cuadro final y suavizar; pliegues por gravedad, no ruido. Mientras tanto el taller usa
comun.Pieza.lona (pliegue procedural).
"""


def tela_colgada(nombre, ancho, alto, amarres, semilla=0, colision=None):
    raise NotImplementedError("telas.tela_colgada: esqueleto; ver docstring del módulo")
