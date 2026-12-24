"""prueba-es.py — compila los sombreadores con la cabecera exacta del navegador (GLSL ES 3.00).  uv run --no-project --with moderngl python prueba-es.py"""
import pathlib, moderngl
S = pathlib.Path(__file__).resolve().parent.parent / "sombras"; L = lambda n: (S / n).read_text("utf8"); c = moderngl.create_standalone_context(require=430); mal = 0
cab = lambda *d: "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n" + "".join(f"#define {x}\n" for x in d)
for e in "abc":
    casos = [(t, cab(*d) + L("malla.vert"), cab(*d) + L("comun.frag") + L(f"estilo-{e}.frag")) for t, d in dict(atlas=["ATLAS"], v=[], talla=["TALLA"], copa=["COPA"], agua=["AGUA"]).items()] + [("cielo", cab("CIELO") + L("cielo.vert"), cab("CIELO") + L("comun.frag") + L(f"estilo-{e}.frag")), ("efectos", cab() + L("efectos.vert"), cab("ESTILO_" + e.upper()) + L("efectos.frag"))]
    if e == "a": casos.append(("orilla", cab() + L("orillas.vert"), cab("CIELO", "ORILLA") + L("comun.frag") + L("estilo-a.frag")))
    for t, v, f in casos:
        try: c.program(vertex_shader=v, fragment_shader=f)
        except Exception as x: mal += 1; print("MAL", e, t, str(x)[:900])
print("mal:", mal, "de 22")
