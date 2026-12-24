"""casa.py — una casa común de Tenochtitlan, del aire al interior. Todo por código: sin modelos ni imágenes de otros.
  blender -b --factory-startup -P casa.py -- <carpeta> <trabajo>…      (siempre con turno y dentro de pesado.py)
  prueba (vistas chicas para revisar)   capas:1600 (interior: luz de la puerta, luz del fogón y relieve)   aire:1600 (la ciudad y su hondura)   bajada:1080:0:143 (cuadros de la bajada y su hondura)   ver:800[:cuadro] (vistas chicas) y sol:<nombre> para comparar amaneceres
Con fuente: una sola pieza, puerta al patio (Valero, 1990, p. 48); adobe sobre cimiento de piedra y techo de paja (Smith et al., 1999, p. 145-147); fogón, metate, comal y ollas. Supuesto: medidas exactas, dónde va cada cosa, petates, canastas, todo el color, la hora, el humo, las siembras, las flores y las canoas."""
import bpy, sys, math, json, time, pathlib, numpy as np
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index("--") + 1:]; SAL = pathlib.Path(A[0]); SAL.mkdir(parents=True, exist_ok=True); az = np.random.default_rng(1519); T0 = time.time()
L, F, H, GR = 5.0, 3.3, 2.0, .42      # largo, fondo y alto de los muros por dentro; grueso
PX, PW, PH = -.35, .95, 1.62; FO = Vector((.35, .35, 0))      # puerta; fogón
SOLES = {"octubre": (105, 12), "octubre_bajo": (101, 10), "octubre_alto": (109, 17), "noviembre": (110, 10), "junio": (66, 9), "enero": (122, 14)}; AMANECER = next((w.split(":")[1] for w in A if w.startswith("sol:")), "octubre")      # hacia dónde está el sol: grados desde el norte y altura
AZ, AL = (math.radians(v) for v in SOLES[AMANECER]); SOL = Vector((math.sin(AZ) * math.cos(AL), math.cos(AZ) * math.cos(AL), math.sin(AL)))
bpy.ops.wm.read_factory_settings(use_empty=True); E = bpy.context.scene; C = E.collection
# ---------- materiales
def mat(nom, a, b, esc=4., rug=.9, bulto=.3, fino=40., estira=(1, 1, 1), mas=None, vidrio=0., emite=None):
    m = bpy.data.materials.new(nom); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; p = next(n for n in N if n.type == "BSDF_PRINCIPLED"); p.inputs["Roughness"].default_value = rug
    co, mp = N.new("ShaderNodeTexCoord"), N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = estira; K.new(co.outputs["Object"], mp.inputs["Vector"]); v = mp.outputs["Vector"]
    def ruido(e, d=6.): n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = e; n.inputs["Detail"].default_value = d; n.inputs["Roughness"].default_value = .62; K.new(v, n.inputs["Vector"]); return n.outputs[0]
    g, h = ruido(esc), ruido(fino); r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = .32, .68; r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (*a, 1), (*b, 1); K.new(g, r.inputs[0]); c = r.outputs[0]
    def mez(x, y, f, modo="MIX"): q = N.new("ShaderNodeMix"); q.data_type = "RGBA"; q.blend_type = modo; e = [s for s in q.inputs if s.enabled]; [K.new(s, i) if hasattr(s, "node") else setattr(i, "default_value", s) for i, s in zip(e, (f, x, y))]; return next(s for s in q.outputs if s.enabled)
    def mate(op, *z): q = N.new("ShaderNodeMath"); q.operation = op; [K.new(s, q.inputs[i]) if hasattr(s, "node") else setattr(q.inputs[i], "default_value", s) for i, s in enumerate(z)]; return q.outputs[0]
    al = mate("ADD", mate("MULTIPLY", g, .7), mate("MULTIPLY", h, .3)); fi = mate("MULTIPLY_ADD", h, .7, .65); q = N.new("ShaderNodeCombineColor"); [K.new(fi, q.inputs[i]) for i in range(3)]; c = mez(c, q.outputs[0], 1., "MULTIPLY")
    if mas: c, al = mas(N, K, co, c, al, mez, mate, ruido)
    K.new(c, p.inputs["Base Color"]); bu = N.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = bulto; bu.inputs["Distance"].default_value = .02; K.new(al, bu.inputs["Height"]); K.new(bu.outputs["Normal"], p.inputs["Normal"])
    if emite: p.inputs["Emission Color"].default_value = (*emite[0], 1); p.inputs["Emission Strength"].default_value = emite[1]
    return m
def adobe_(N, K, co, c, al, mez, mate, ruido):      # aplanado de lodo; donde se cayó se ven las hiladas; hacia arriba, humo
    s = N.new("ShaderNodeSeparateXYZ"); K.new(co.outputs["Object"], s.inputs[0]); x = mate("ADD", s.outputs["X"], s.outputs["Y"]); z = s.outputs["Z"]; v = N.new("ShaderNodeCombineXYZ"); K.new(x, v.inputs[0]); K.new(z, v.inputs[1]); b = N.new("ShaderNodeTexBrick"); K.new(v.outputs[0], b.inputs["Vector"])
    for k, w in (("Scale", 1.), ("Brick Width", .46), ("Row Height", .13), ("Mortar Size", .009), ("Mortar Smooth", 1.)): b.inputs[k].default_value = w
    b.inputs["Color1"].default_value = (.33, .235, .148, 1); b.inputs["Color2"].default_value = (.275, .19, .118, 1); b.inputs["Mortar"].default_value = (.20, .138, .088, 1); f = mate("MULTIPLY", mate("SUBTRACT", ruido(1.3, 7.), .553), 9.); f = mate("MINIMUM", mate("MAXIMUM", f, 0.), 1.)
    c = mez(c, b.outputs[0], f); al = mate("SUBTRACT", al, mate("MULTIPLY", f, mate("MULTIPLY_ADD", b.outputs[1], .5, .45))); hu = mate("MULTIPLY", mate("MINIMUM", mate("MAXIMUM", mate("MULTIPLY_ADD", z, .55, -.45), 0.), 1.), .62); return mez(c, (.045, .034, .026, 1), hu), al
def verde_(N, K, co, c, al, mez, mate, ruido): c, al = tierra_(N, K, co, c, al, mez, mate, ruido); f = mate("MINIMUM", mate("MAXIMUM", mate("MULTIPLY", mate("SUBTRACT", ruido(.21, 6.), .43), 6.), 0.), .88); return mez(c, (.085, .160, .030, 1), f), al
def paja_(N, K, co, c, al, mez, mate, ruido):      # cada techo con su edad: dorado el nuevo, gris el viejo
    o = N.new("ShaderNodeObjectInfo").outputs["Random"]; return mez(mez(c, (.58, .36, .10, 1), mate("MULTIPLY", mate("GREATER_THAN", o, .62), .45)), (.21, .185, .155, 1), mate("MULTIPLY", mate("LESS_THAN", o, .30), .6)), al
def muro_(N, K, co, c, al, mez, mate, ruido): o = N.new("ShaderNodeObjectInfo").outputs["Random"]; return mez(c, (.46, .22, .12, 1), mate("MULTIPLY", mate("GREATER_THAN", o, .72), .42)), al      # unos lodos más rojos que otros
def seno(mate, x, k, mas=0.): return mate("SINE", mate("MULTIPLY_ADD", x, k, mas))
def tejido_(N, K, co, c, al, mez, mate, ruido):      # petate: cuadros de tule que cambian de dirección
    s = N.new("ShaderNodeSeparateXYZ"); K.new(co.outputs["Object"], s.inputs[0]); q = N.new("ShaderNodeTexChecker"); q.inputs["Scale"].default_value = 26.; K.new(co.outputs["Object"], q.inputs["Vector"]); f = q.outputs[1]; a, b = seno(mate, s.outputs["X"], 520.), seno(mate, s.outputs["Y"], 520.)
    r = mate("ADD", mate("MULTIPLY", a, f), mate("MULTIPLY", b, mate("SUBTRACT", 1., f))); r = mate("MULTIPLY_ADD", r, .5, .5); c = mez(c, (.24, .17, .08, 1), mate("MULTIPLY", mate("SUBTRACT", 1., r), .55)); return mez(c, (.66, .55, .33, 1), mate("MULTIPLY", f, .22)), mate("ADD", mate("MULTIPLY", al, .3), mate("MULTIPLY", r, .7))
def cesto_(N, K, co, c, al, mez, mate, ruido):      # canasta: vueltas que pasan por delante y por detrás
    s = N.new("ShaderNodeSeparateXYZ"); K.new(co.outputs["Object"], s.inputs[0]); g = mate("ARCTAN2", s.outputs["Y"], s.outputs["X"]); z = mate("MULTIPLY", s.outputs["Z"], 58.); r = mate("MULTIPLY", seno(mate, g, 18.), mate("COSINE", mate("MULTIPLY", mate("FLOOR", z), math.pi))); r = mate("MULTIPLY", mate("MULTIPLY_ADD", r, .5, .5), mate("ABSOLUTE", mate("SINE", mate("MULTIPLY", z, math.pi)))); return mez(c, (.13, .085, .035, 1), mate("MULTIPLY", mate("SUBTRACT", 1., r), .75)), r
def grano_(N, K, co, c, al, mez, mate, ruido):      # mazorca: granos apretados; unas claras y otras oscuras
    v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = 150.; K.new(co.outputs["Object"], v.inputs["Vector"]); d = v.outputs[0]; o = N.new("ShaderNodeObjectInfo"); c = mez(c, (.20, .045, .035, 1), mate("GREATER_THAN", o.outputs["Random"], .78)); return mez(c, (.16, .085, .025, 1), mate("MINIMUM", mate("MAXIMUM", mate("MULTIPLY_ADD", d, 2.4, -1.05), 0.), .7)), mate("SUBTRACT", 1., d)
def tierra_(N, K, co, c, al, mez, mate, ruido): f = mate("MINIMUM", mate("MAXIMUM", mate("MULTIPLY", mate("SUBTRACT", ruido(.55, 4.), .5), 4.), 0.), .5); return mez(c, (.20, .145, .092, 1), f), al
M = {"adobe": mat("adobe", (.36, .255, .16), (.47, .35, .235), 2.2, .95, .45, 34., mas=adobe_), "afuera": mat("afuera", (.42, .31, .20), (.55, .43, .30), 1.8, .95, .4, 30., mas=muro_), "cal": mat("cal", (.47, .44, .385), (.60, .57, .51), 1.6, .9, .3, 26.), "piso": mat("piso", (.23, .165, .105), (.33, .245, .16), 1.5, .92, .35, 55., mas=tierra_), "patio": mat("patio", (.40, .30, .195), (.52, .41, .28), .35, .96, .35, 18., mas=verde_),
     "piedra": mat("piedra", (.075, .07, .066), (.17, .16, .15), 9., .85, .7, 70.), "metate": mat("metate", (.10, .098, .095), (.19, .185, .18), 16., .8, .8, 120.), "barro": mat("barro", (.36, .15, .075), (.50, .235, .125), 5., .62, .16, 60.), "tizne": mat("tizne", (.018, .014, .012), (.10, .05, .03), 6., .8, .25, 60.), "negro": mat("negro", (.02, .018, .017), (.05, .043, .04), 8., .5, .2, 60.),
     "paja": mat("paja", (.30, .215, .105), (.52, .40, .215), 7., .85, .2, 90., (1, 1, .2), mas=paja_), "paja_d": mat("paja_d", (.10, .068, .036), (.23, .16, .085), 7., .9, .2, 90., (1, 1, .2)), "palo": mat("palo", (.085, .055, .035), (.19, .125, .075), 5., .8, .5, 60., (1, 1, .15)), "petate": mat("petate", (.42, .33, .18), (.58, .475, .28), 6., .8, .35, 80., mas=tejido_), "cesto": mat("cesto", (.36, .26, .125), (.50, .385, .20), 6., .8, .7, 80., mas=cesto_), "totomoxtle": mat("totomoxtle", (.50, .41, .25), (.64, .55, .36), 9., .7, .3, 60.), "ceniza": mat("ceniza", (.22, .21, .20), (.42, .40, .385), 12., 1., .6, 90.), "maiz": mat("maiz", (.62, .46, .17), (.80, .66, .36), 9., .42, .8, 80., mas=grano_),
     "brasa": mat("brasa", (.02, .015, .012), (.09, .05, .035), 20., .95, .6, 90.), "hoja": mat("hoja", (.050, .140, .016), (.150, .290, .036), 3., .55, .1, 40.), "milpa": mat("milpa", (.075, .200, .018), (.210, .380, .045), 5., .5, .1, 40.), "flor": mat("flor", (.80, .22, .012), (.95, .42, .025), 9., .7, .1, 60.), "agua": mat("agua", (.030, .050, .040), (.040, .066, .050), 1., .05, .10, 6.)}
nb = M["brasa"].node_tree; pb = next(n for n in nb.nodes if n.type == "BSDF_PRINCIPLED"); no_, ra_, em_ = nb.nodes.new("ShaderNodeTexNoise"), nb.nodes.new("ShaderNodeValToRGB"), nb.nodes.new("ShaderNodeEmission"); no_.inputs["Scale"].default_value = 26; ra_.color_ramp.elements[0].position, ra_.color_ramp.elements[1].position = .42, .66; ra_.color_ramp.elements[0].color, ra_.color_ramp.elements[1].color = (.05, .002, 0, 1), (1, .23, .03, 1); nb.links.new(no_.outputs[0], ra_.inputs[0]); nb.links.new(ra_.outputs[0], em_.inputs[0]); su_ = nb.nodes.new("ShaderNodeAddShader"); nb.links.new(pb.outputs[0], su_.inputs[0]); nb.links.new(em_.outputs[0], su_.inputs[1]); nb.links.new(su_.outputs[0], next(n for n in nb.nodes if n.type == "OUTPUT_MATERIAL").inputs[0]); em_.inputs[1].default_value = 0
def pon(nom, V, Fs, m, liso=False, sitio=None, en=None):
    e = bpy.data.meshes.new(nom); e.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(map(int, f)) for f in Fs]); e.materials.append(M[m]); e.validate(); e.update()
    if liso: e.polygons.foreach_set("use_smooth", [True] * len(e.polygons))
    o = bpy.data.objects.new(nom, e); (en or C).objects.link(o); o.location = sitio or (0, 0, 0); return o
def caja(nom, a, b, m, en=None, det=0, tose=0., bis=.03):      # caja con canto gastado y, si se pide, con la cara un poco chueca
    a, b = np.array(a, float), np.array(b, float); V = [(x, y, z) for z in (0, 1) for y in (0, 1) for x in (0, 1)]; Fs = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]; o = pon(nom, np.array(V) * (b - a) - (b - a) / 2, Fs, m, True, tuple((a + b) / 2), en)
    if det: s = o.modifiers.new("s", "SUBSURF"); s.subdivision_type = "SIMPLE"; s.levels = s.render_levels = det
    if tose: t = bpy.data.textures.new(nom, "CLOUDS"); t.noise_scale = .6; d = o.modifiers.new("d", "DISPLACE"); d.texture = t; d.strength = tose; d.mid_level = .5; d.texture_coords = "GLOBAL"
    if bis: q = o.modifiers.new("b", "BEVEL"); q.width = bis; q.segments = 3; q.limit_method = "ANGLE"
    return o
def bola(nom, r, m, sitio, esc=(1, 1, 1), tose=.25, det=4, en=None, semilla=0, cuad=1., gira=0.):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=det, radius=1, location=(0, 0, 0)); o = bpy.context.object; V = np.array([v.co for v in o.data.vertices]); V = np.sign(V) * np.abs(V) ** cuad; g = np.random.default_rng(semilla + 7); d = np.zeros(len(V))
    for k in range(5): w = g.normal(size=(3,)) * (1.1 + k * 1.1); d += np.sin(V @ w + g.uniform(0, 6)) / (1.5 + k)
    V = V * (1 + tose * d[:, None] * .4) * np.array(esc) * r; e = o.data; e.vertices.foreach_set("co", V.ravel()); e.materials.append(M[m]); e.polygons.foreach_set("use_smooth", [True] * len(e.polygons)); o.name = nom; o.location = sitio; o.rotation_euler = (0, 0, gira)
    if en: [c.objects.unlink(o) for c in o.users_collection]; en.objects.link(o)
    return o
def torno(nom, perfil, m, sitio, n=56, gira=0., en=None):      # vasijas: perfil (radio, alto), con grueso
    P = np.array(perfil, float); V, Fs = [], []; k = len(P)
    for i in range(n): a = 2 * math.pi * i / n; V += [(r * math.cos(a) * (1 + .012 * math.sin(3 * a + z * 9)), r * math.sin(a) * (1 + .012 * math.cos(2 * a + 1)), z) for r, z in P]
    for i in range(n): j = (i + 1) % n; Fs += [(i * k + q, j * k + q, j * k + q + 1, i * k + q + 1) for q in range(k - 1)]
    o = pon(nom, V, Fs, m, True, sitio, en); o.rotation_euler = (0, gira, 0); s = o.modifiers.new("s", "SUBSURF"); s.levels = s.render_levels = 1; return o
def vara(V, Fs, a, b, r0, r1, n=7, curva=0.):      # un palo de a hasta b, a mano
    a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.linalg.norm(d); d /= l; u = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); u /= np.linalg.norm(u); w = np.cross(d, u); o = len(V); K = 6; f = az.uniform(0, 6); q = az.normal(size=2) * curva
    for k in range(K + 1): t = k / K; c = a + d * l * t + (u * q[0] + w * q[1]) * math.sin(t * math.pi) + (u * math.sin(f + t * 9) + w * math.cos(f + t * 7)) * r0 * .18; r = r0 + (r1 - r0) * t; V += [tuple(c + (u * math.cos(2 * math.pi * i / n) + w * math.sin(2 * math.pi * i / n)) * r) for i in range(n)]
    for k in range(K): Fs += [(o + k * n + i, o + k * n + (i + 1) % n, o + (k + 1) * n + (i + 1) % n, o + (k + 1) * n + i) for i in range(n)]
    Fs += [tuple(o + i for i in range(n))[::-1], tuple(o + K * n + i for i in range(n))]
# ---------- la casa
def casa(col, fina, hebras):
    X, Y = L / 2, F / 2; Xe, Ye = X + GR, Y + GR; a, b = PX - PW / 2, PX + PW / 2; det = 5 if fina else 0; to = .05 if fina else 0; mu = "adobe" if fina else "afuera"
    for n, p, q in (("norte", (-Xe, Y, .0), (Xe, Ye, H)), ("poniente", (-Xe, -Ye, 0), (-X, Y + .02, H)), ("oriente", (X, -Ye, 0), (Xe, Y + .02, H)), ("sur1", (-X - .02, -Ye, 0), (a, -Y, H)), ("sur2", (b, -Ye, 0), (X + .02, -Y, H)), ("dintel", (a - .02, -Ye, PH + .1), (b + .02, -Y, H))): caja(n, p, q, mu, col, det, to * (.22 if n == "dintel" else 1.), .05)
    cim = [(x, -Ye - .03) for x in np.arange(-Xe, Xe, .27) if not a - .28 < x < b + .12] + [(x, Ye + .03) for x in np.arange(-Xe, Xe, .27)] + [(s * (Xe + .03), y) for s in (-1, 1) for y in np.arange(-Ye, Ye, .27)]
    for i, (x, y) in enumerate(cim):
        lado = abs(x) > Xe - .01
        for h in range(2 if fina else 1): e = az.uniform(.75, 1.25); bola("cimiento", .135 * e, "piedra", (x + (0 if lado else az.uniform(-.04, .04) + .13 * h), y + (az.uniform(-.04, .04) + .13 * h if lado else 0), .05 + .155 * h + az.uniform(-.02, .02)), (az.uniform(.95, 1.35), .62, az.uniform(.62, .85)), .34, 3 if fina else 2, col, i * 2 + h, .72, (math.pi / 2 if lado else 0) + az.uniform(-.12, .12))
    V, Fs = [], []; [vara(V, Fs, (a - .22, y, PH + .045), (b + .22, y, PH + .06), .055, .05, 9, .01) for y in np.arange(-Ye + .05, -Y, .105)]; [vara(V, Fs, (x, -Ye + .08, 0), (x, -Ye + .08, PH), .05, .045, 9, .01) for x in (a + .03, b - .03)]
    alto = 1.75; vuela = .5; ca = lambda y: H + alto * (1 - abs(y) / (Ye + .0)); pend = math.atan2(alto, Ye); xs = np.arange(-Xe + .1, Xe, .62)      # morillos, varas y caballete
    vara(V, Fs, (-Xe - .35, 0, H + alto - .07), (Xe + .35, 0, H + alto - .05), .07, .06, 9, .03)
    for x in xs: [vara(V, Fs, (x + az.uniform(-.04, .04), s * (Ye + vuela * .8), ca(Ye + vuela * .8) - .02), (x, 0, H + alto - .02), .05, .038, 8, .03) for s in (-1, 1)]
    for s in (-1, 1): [vara(V, Fs, (-Xe - .3, s * y, ca(y) + .055), (Xe + .3, s * y, ca(y) + .055), .018, .014, 6, .02) for y in np.arange(.12, Ye + vuela * .8, .17 if fina else .4)]
    for x in (-1.55, .1, 1.7): vara(V, Fs, (x, -Ye, H - .03), (x, Ye, H - .02), .065, .055, 9, .02)      # tirantes de muro a muro
    pon("palos", V, Fs, "palo", True, None, col)
    # paja: capas de hebras de abajo hacia arriba, encimadas; abajo de todo, un forro para que no pase luz
    for s in (-1, 1): e = Ye + vuela * .82; pon("forro", [(-Xe - .3, s * e, ca(e) + .10), (Xe + .3, s * e, ca(e) + .10), (Xe + .3, 0, H + alto + .10), (-Xe - .3, 0, H + alto + .10)], [(0, 1, 2, 3)], "paja_d", False, None, col)
    for dentro in ((False, True) if fina else (False,)):
        n = hebras // (3 if dentro else 1); s = np.where(az.random(n) < .5, -1., 1.); t = az.random(n); y = (1 - t) * (Ye + vuela) ; largo = az.uniform(.35, .75, n) * (.6 if dentro else 1.); x = az.uniform(-Xe - .42, Xe + .42, n); q = az.normal(0, .13, n); dy = -s * largo * math.cos(pend); dz = largo * math.sin(pend); P = np.stack([x, s * y, H + alto * (1 - y / Ye) + (.075 if dentro else .13) + az.uniform(0, .02 if dentro else .13, n)], 1); D = np.stack([q * largo, dy, dz], 1)
        D[y < .3, 2] *= .3; an = az.uniform(.0024, .0052, n) * (1 if fina else 4.); lado = np.stack([an, np.zeros(n), az.normal(0, .5, n) * an], 1); cae = np.stack([np.zeros(n), np.zeros(n), -az.uniform(.0, .09, n) * (y > Ye + vuela * .75)], 1); W = np.stack([P - lado + cae, P + lado + cae, P + D * .5 + lado, P + D * .5 - lado, P + D + lado * .4, P + D - lado * .4], 1).reshape(-1, 3); i = np.arange(n)[:, None] * 6
        pon("paja", W, np.concatenate([i + [0, 1, 2, 3], i + [3, 2, 4, 5]]), "paja_d" if dentro else "paja", False, None, col)
    for s in (-1, 1):      # hastiales de vara y lodo
        xx = s * (Xe - .1); pon("hastial", [(xx, -Ye, H - .02), (xx, Ye, H - .02), (xx, 0, H + alto - .02), (xx - s * .12, -Ye, H - .02), (xx - s * .12, Ye, H - .02), (xx - s * .12, 0, H + alto - .02)], [(0, 1, 2), (3, 5, 4)], mu, False, None, col)
hero = bpy.data.collections.new("hero"); C.children.link(hero); casa(hero, True, 140000)
otra = bpy.data.collections.new("otra"); casa(otra, False, 16000)
def seco(col, x, y):      # nada del barrio lejano cae dentro de un canal
    for cy, an in ((-15.5, 3.2), (26., 2.2)):
        m = an + (4. if col.name == "otra" else .9)
        if abs(x) > 40 and abs(y) < 40 and abs(y - cy) < m: y = cy + math.copysign(m, y - cy)
    return y
HUMOS = [(0., 0., H + 1.75, 1.)]      # techos de los que sale humo; el primero es «Esta casa»
def copia(col, x, y, gira, esc=1.):
    y = seco(col, x, y); col.name == "otra" and HUMOS.append((x, y, (H + 1.75) * esc, esc)); o = bpy.data.objects.new("c", None); o.instance_type = "COLLECTION"; o.instance_collection = col; o.location = (x, y, 0); o.rotation_euler = (0, 0, gira); o.scale = (esc,) * 3; C.objects.link(o)
# ---------- adentro
n = 90; g = np.linspace(-1, 1, n); XX, YY = np.meshgrid(g * (L / 2 + .3), g * (F / 2 + .3)); r = np.hypot(XX - FO.x, YY - FO.y); ZZ = .012 * np.sin(XX * 2.3 + 1) * np.cos(YY * 2.9) + .006 * np.sin(XX * 7 + YY * 5) - .03 * np.exp(-(r / .3) ** 2); q = np.arange(n * n).reshape(n, n)
pon("piso", np.stack([XX, YY, ZZ + .02], -1).reshape(-1, 3), np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4), "piso", True)
for k in range(3): a = k * 2.094 + 1.05; bola("tenamaztle", .118, "piedra", (FO.x + .235 * math.cos(a), FO.y + .235 * math.sin(a), .11), (1, .85, 1.2), .34, 5, None, 40 + k, .8, k * 1.3)
bola("ceniza", .30, "ceniza", (FO.x, FO.y, .0), (1, 1, .13), .3, 5, None, 3)
for k in range(46): a, d = az.uniform(0, 6.28), .19 * math.sqrt(az.random()); bola("brasa", az.uniform(.014, .034), "brasa", (FO.x + d * math.cos(a), FO.y + d * math.sin(a), .045 + az.uniform(0, .03)), (1.3, .9, .8), .5, 2, None, 100 + k)
V, Fs = [], []; [vara(V, Fs, (FO.x + math.cos(a) * .5, FO.y + math.sin(a) * .5, .045), (FO.x + math.cos(a) * .06, FO.y + math.sin(a) * .06, .075), .024, .02, 9, .01) for a in (3.75, 4.62, 2.2, .1)]; pon("lena", V, Fs, "palo", True)
olla = lambda s: [(0, 0), (.09 * s, .004 * s), (.155 * s, .05 * s), (.185 * s, .125 * s), (.165 * s, .20 * s), (.115 * s, .245 * s), (.105 * s, .265 * s), (.135 * s, .295 * s), (.128 * s, .30 * s), (.095 * s, .265 * s), (.10 * s, .24 * s), (.15 * s, .195 * s), (.168 * s, .125 * s), (.14 * s, .06 * s), (0, .02 * s)]
torno("olla_fuego", olla(1.02), "tizne", (FO.x, FO.y, .225)); torno("olla1", olla(1.35), "barro", (1.62, 1.18, .02)); torno("olla2", olla(.95), "barro", (2.06, .82, .02)); torno("olla3", olla(.72), "negro", (1.22, 1.36, .02))
jarro = [(0, 0), (.08, 0), (.15, .08), (.17, .19), (.13, .31), (.06, .38), (.055, .44), (.085, .47), (.075, .472), (.045, .43), (.05, .37), (.12, .30), (.155, .19), (.13, .09), (0, .03)]; torno("cantaro", jarro, "barro", (-1.95, 1.22, .02)); torno("cajete", [(0, 0), (.05, 0), (.11, .045), (.125, .075), (.118, .075), (.10, .045), (0, .012)], "barro", (-.30, .40, .025))
torno("comal", [(0, 0), (.20, .012), (.245, .035), (.25, .042), (.235, .042), (.19, .022), (0, .012)], "tizne", (1.02, .16, .022), 64, .03)
# metate con tres patas y su mano
g = np.linspace(-1, 1, 25); XX, YY = np.meshgrid(g, g); Z = .055 * XX ** 2 - .07 * YY + .20; m = np.arange(625).reshape(25, 25); arr = np.stack([XX * .15, YY * .24, Z], -1).reshape(-1, 3); aba = arr - [0, 0, .05]; Fm = [*np.stack([m[:-1, :-1], m[:-1, 1:], m[1:, 1:], m[1:, :-1]], -1).reshape(-1, 4), *(np.stack([m[:-1, :-1], m[1:, :-1], m[1:, 1:], m[:-1, 1:]], -1).reshape(-1, 4) + 625)]
bor = np.concatenate([m[0, :-1], m[:-1, -1], m[-1, :0:-1], m[:0:-1, 0]]); Fm += [(bor[i], bor[i] + 625, bor[(i + 1) % len(bor)] + 625, bor[(i + 1) % len(bor)]) for i in range(len(bor))]; me = pon("metate", np.concatenate([arr, aba]), Fm, "metate", True, (-.42, .80, .02)); me.rotation_euler = (0, 0, .95)
V, Fs = [], []; R = Matrix.Rotation(.95, 3, "Z"); [vara(V, Fs, tuple(R @ Vector(p) + Vector((-.42, .80, .02))), tuple(R @ Vector((p[0] * 1.15, p[1] * 1.1, 0)) + Vector((-.42, .80, .02))), .032, .024, 9) for p in ((-.1, -.17, .23), (.1, -.17, .23), (0, .18, .12))]; a_, b_ = R @ Vector((-.19, -.05, .262)) + Vector((-.42, .80, .02)), R @ Vector((.19, -.03, .262)) + Vector((-.42, .80, .02)); vara(V, Fs, a_, b_, .026, .026, 14); pon("metlapil", V, Fs, "metate", True)
# petates: uno enrollado contra el muro y otro tendido
for k, (x, y, r0, gi) in enumerate(((-2.12, .45, .10, .0), (-2.30, .28, .085, .06))):
    V, Fs = [], []; vu = 5.2; N = 170
    for i in range(N + 1): t = i / N; a = t * vu * 2 * math.pi; r = r0 * (.25 + .75 * t); V += [(x + r * math.cos(a) + z * gi * .5, y + r * math.sin(a), .03 + z * 1.25) for z in (0, 1)]
    pon("petate", V, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(N)], "petate", True).modifiers.new("s", "SOLIDIFY").thickness = .006
n1, n2 = 60, 34; q = np.arange((n1 + 1) * (n2 + 1)).reshape(n2 + 1, n1 + 1); u, v = np.meshgrid(np.linspace(0, 1, n1 + 1), np.linspace(0, 1, n2 + 1)); R2 = np.array([[math.cos(.12), -math.sin(.12)], [math.sin(.12), math.cos(.12)]]); xy = np.stack([(u - .5) * 1.75, (v - .5) * .9], -1) @ R2.T + [1.12, -.74]; pon("petate2", np.concatenate([xy, (.034 + .012 * np.sin(xy[..., 0] * 2.3 + 1) * np.cos(xy[..., 1] * 2.9) + .006 * np.sin(xy[..., 0] * 7 + xy[..., 1] * 5) + .010 * np.abs(2 * u - 1) ** 14)[..., None]], -1).reshape(-1, 3), np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4), "petate", True).modifiers.new("s", "SOLIDIFY").thickness = .008
for x, y, s in ((-1.45, 1.32, 1.), (-1.1, 1.42, .72)): torno("canasta", [(0, 0), (.13 * s, 0), (.18 * s, .10 * s), (.20 * s, .20 * s), (.19 * s, .20 * s), (.165 * s, .10 * s), (.12 * s, .02 * s), (0, .02 * s)], "cesto", (x, y, .02)); [bola("mazorca", .034 * s, "maiz", (x + az.normal(0, .06) * s, y + az.normal(0, .06) * s, .17 * s + az.uniform(0, .05)), (2.6, 1, 1), .06, 3, None, 300 + k).__setattr__("rotation_euler", (0, az.uniform(-.4, .4), az.uniform(0, 6))) for k in range(13)]
for k in range(9): bola("colgada", .032, "maiz", (1.7 + az.normal(0, .06), .30 + k * .062, H - .24 - az.uniform(0, .09)), (1, 1, 2.5), .06, 3, None, 330 + k)      # mazorcas amarradas al tirante
V, Fs = [], []
for k in range(170): x, y, a, l = az.uniform(-2.2, 2.3), az.uniform(-1.5, 1.4), az.uniform(0, 6.28), az.uniform(.03, .11); q = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-q[1], q[0], 0]) * .0022; b = np.array([x, y, .036]); o = len(V); (abs(x - FO.x) > .4 or abs(y - FO.y) > .4) and (V.extend(tuple(v) for v in (b - q * l - s, b + q * l - s, b + q * l + s, b - q * l + s)), Fs.append((o, o + 1, o + 2, o + 3)))
pon("pajitas", V, Fs, "paja"); V, Fs = [], []
for ob in [o for o in bpy.data.objects if o.name.startswith("colgada")]:
    for k in range(5): a = k * 1.257 + ob.location.x * 40; r = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-r[1], r[0], 0]) * .013; b = np.array(ob.location) + [0, 0, .072]; o = len(V); V += [tuple(b + r * .012 - s), tuple(b + r * .012 + s), tuple(b + r * .030 + s * .9 + [0, 0, .05]), tuple(b + r * .030 - s * .9 + [0, 0, .05]), tuple(b + r * .012 + [0, 0, .13])]; Fs += [(o, o + 1, o + 2, o + 3), (o + 3, o + 2, o + 4)]
pon("hojas_mazorca", V, Fs, "totomoxtle")
# ---------- afuera: el solar y sus vecinos
n = 340; g = np.linspace(-1, 1, n); XX, YY = np.meshgrid(np.sign(g) * np.abs(g) ** 2.2 * 160, np.sign(g) * np.abs(g) ** 2.2 * 160); ZZ = .03 * np.sin(XX * .7) * np.cos(YY * .6) - .02; dentro = (np.abs(XX) < L / 2 + .2) & (np.abs(YY) < F / 2 + .2); ZZ[dentro] = -.12; can = np.exp(-(((YY + 15.5) / 2.6) ** 10)) + np.exp(-(((YY - 26) / 1.7) ** 10)); ZZ -= can * 1.5; orilla = 148 + 5 * np.sin(XX * .05) + 4 * np.sin(YY * .07 + 1) + 3 * np.sin(XX * .13 + YY * .1); ZZ -= 3. * np.clip((np.maximum(np.abs(XX), np.abs(YY)) - orilla) / 5, 0, 1); q = np.arange(n * n).reshape(n, n)
pon("patio", np.stack([XX, YY, ZZ], -1).reshape(-1, 3), np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4), "patio", True); pon("canal", [(-160, -18.5, -.75), (160, -18.5, -.75), (160, -12.5, -.75), (-160, -12.5, -.75), (-160, 23, -.75), (160, 23, -.75), (160, 29, -.75), (-160, 29, -.75)], [(0, 1, 2, 3), (4, 5, 6, 7)], "agua")
def cerca(x0, y0, x1, y1, puerta, m="afuera"):
    for p, q_ in (((x0, y1 - .3, 0), (x1, y1, 1.15)), ((x0, y0, 0), (x0 + .3, y1, 1.15)), ((x1 - .3, y0, 0), (x1, y1, 1.15)), ((x0, y0, 0), (puerta - .8, y0 + .3, 1.15)), ((puerta + .8, y0, 0), (x1, y0 + .3, 1.15))): caja("cerca", p, q_, m, None, 3, .07, .06)
cerca(-7.5, -11, 8.5, 5, 1.5); cerca(-25, -11, -8.6, 5, -15); cerca(9.6, -11, 25, 5, 15, "cal"); [cerca(x, 6.2, x + 15.5, 22, x + 6) for x in (-25, -8, 9)]; [cerca(x, -34, x + 15.5, -19.5, x + 6, "cal" if x == -8 else "afuera") for x in (-25, -8, 9)]
for x, y, gi, s in ((6.35, -8.1, -1.52, .8), (-15, 1, .06, 1), (-20, -6, 1.5, .85), (15.5, .5, -.05, 1.05), (20.5, -5, -1.55, .8), (-17, 16, -.04, 1), (-21, 10, 1.5, .8), (0, 17, .06, 1), (16, 17, -.09, 1.1), (22, 11, -1.5, .8), (-1, -28, .1, 1), (-17, -28, 0, 1), (17, -27, .05, 1.), (6, -23, -1.54, .7), (-36, 0, .1, 1), (-36, 16, 0, 1.1), (36, 2, 0, 1), (35, 18, .1, 1), (-10, 34, 0, 1), (8, 36, .1, 1), (24, 33, 0, 1), (-26, 33, .1, 1), (-34, -27, 0, 1), (34, -28, 0, 1)): copia(otra, x, y, gi, s)
def follaje(col, ce, n, r, ancho=(.05, .10)): P = ce[az.integers(0, len(ce), n)]; d = az.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; P = P + d * (r * az.random(n) ** .62 * az.uniform(.8, 1.35, n))[:, None]; u = np.cross(d, az.normal(size=(n, 3))); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(d, u) * .022; u = u * az.uniform(*ancho, n)[:, None]; W = np.stack([P - u, P + w, P + u, P - w], 1).reshape(-1, 3); i = np.arange(n)[:, None] * 4; pon("follaje", W, i + [0, 1, 2, 3], "hoja", False, None, col)
arb = bpy.data.collections.new("arbol"); V, Fs = [], []; vara(V, Fs, (0, 0, -.2), (.12, .08, 2.3), .16, .10, 12, .08); pu = []
for k in range(11): a = k * 2.4; q = .5 + .75 * math.sqrt(k / 11); b = np.array([q * math.cos(a), q * math.sin(a), 3.9 - q * .75 + .25 * (k % 3)]); o = np.array([.12, .08, 1.7 + .06 * k]); vara(V, Fs, tuple(o), tuple(b), .055, .018, 8, .08); pu += [b, (o + 2 * b) / 3 + [0, 0, .1], b + [0, 0, .35]]
pon("tronco", V, Fs, "palo", True, None, arb); follaje(arb, np.array(pu), 21000, .46)
ahu = bpy.data.collections.new("ahuejote"); V, Fs = [], []; vara(V, Fs, (0, 0, -.6), (.06, .04, 7.4), .13, .03, 10, .1); pu = []
for k in range(34): z = 1.3 + 6.1 * k / 34; q = .42 * math.sin(math.pi * min(1, (z - .7) / 7.4) ** .8) + .06; a = k * 2.4; b = np.array([q * math.cos(a), q * math.sin(a), z + .45]); vara(V, Fs, (.03, .02, z), tuple(b), .025, .01, 6, .04); pu += [b]
pon("tronco", V, Fs, "palo", True, None, ahu); follaje(ahu, np.array(pu), 15000, .36, (.05, .09))
mata = bpy.data.collections.new("mata"); V, Fs = [], []
for k in range(70): a, q = az.uniform(0, 6.28), az.uniform(.12, .34); h = az.uniform(.16, .42); r = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-math.sin(a), math.cos(a), 0]) * .018; o = len(V); V += [tuple(r * .02 - s), tuple(r * .02 + s), tuple(r * q * .55 + s * 1.2 + [0, 0, h]), tuple(r * q * .55 - s * 1.2 + [0, 0, h]), tuple(r * q + [0, 0, h * .72])]; Fs += [(o, o + 1, o + 2, o + 3), (o + 3, o + 2, o + 4)]
pon("mata", V, Fs, "hoja", False, None, mata)
def ahuejotes(y, x0, x1): [copia(ahu, x + az.uniform(-1, 1), y + az.uniform(-.3, .3), az.uniform(0, 6), az.uniform(.75, 1.15)) for x in np.arange(x0, x1, 5.2) if not -9 < x < 3.5 or y > 0 or y < -18]
ahuejotes(-12.1, -70, 75); ahuejotes(-19.0, -70, 75); ahuejotes(23.6, -90, 95); ahuejotes(28.4, -90, 95)
for x0, y0, nx, ny in ((-6.8, -2.6, 5, 9), (-24, -9.8, 9, 6), (10.6, -10, 6, 7), (-7, 8, 6, 10), (9.8, 8, 7, 9), (-24, 16.5, 12, 6), (-7, -33, 11, 7), (9.8, -33, 9, 8), (3.2, -10.2, 6, 3)): [copia(mata, x0 + i * .55 + az.normal(0, .05), y0 + j * .62 + az.normal(0, .05), az.uniform(0, 6), az.uniform(.7, 1.25)) for i in range(nx) for j in range(ny)]
for x in np.arange(-110, 112, 14.5):      # más barrio hasta el lago
    for y in np.arange(41, 150, 13.5):
        if az.random() < .84: copia(otra, x + az.uniform(-2.5, 2.5), y + az.uniform(-2, 2), az.choice([0, 0, 0, math.pi / 2, math.pi]) + az.normal(0, .07), az.uniform(.75, 1.12))
        if az.random() < .55: copia(ahu if az.random() < .5 else arb, x + az.uniform(5, 9), y + az.uniform(-5, 5), az.uniform(0, 6), az.uniform(.8, 1.3))
for x in (*np.arange(-110, -40, 14.5), *np.arange(44, 112, 14.5)):
    for y in np.arange(-26, 36, 14): copia(otra, x + az.uniform(-2, 2), y + az.uniform(-2, 2), az.choice([0, math.pi / 2]), az.uniform(.8, 1.1)); copia(arb, x + 7, y + az.uniform(-5, 5), az.uniform(0, 6), az.uniform(.8, 1.2))
# lago y cerros del fondo (forma supuesta)
pon("lago", [(-1800, -400, -1.7), (1800, -400, -1.7), (1800, 800, -1.7), (-1800, 800, -1.7)], [(0, 1, 2, 3)], "agua"); xs = np.linspace(-1800, 1800, 530)
for k, (yy, hh, co_) in enumerate(((640, 46, (.30, .40, .50)), (780, 78, (.42, .54, .66)))): al = hh * (.45 + .3 * np.sin(xs * .006 + k * 2) + .16 * np.sin(xs * .017 + k) + .06 * np.sin(xs * .05 + 2 * k)); M["cerro%d" % k] = mat("cerro%d" % k, tuple(v * .2 for v in co_), tuple(v * .24 for v in co_), .02, 1., 0., 1., emite=(co_, .55)); m_ = len(xs); pon("cerro", [(x, yy, -2) for x in xs] + [(x, yy, max(2., z)) for x, z in zip(xs, al)], [(i, i + 1, m_ + i + 1, m_ + i) for i in range(m_ - 1)], "cerro%d" % k)
# una canoa en el canal
V, Fs = [], []; mm, kk = 30, 9
for lado_, (an_, fo_) in enumerate(((1., 0.), (.86, .05))):
    for i in range(mm + 1): s = i / mm * 2 - 1; w = .36 * (1 - abs(s) ** 3.2) + .05; [V.append((s * 2.5 * (1 - .02 * lado_), w * an_ * math.sin((j / (kk - 1) - .5) * math.pi), fo_ + .40 * (1 - math.cos((j / (kk - 1) - .5) * math.pi) ** .6) + .10 * abs(s) ** 3)) for j in range(kk)]
o_ = (mm + 1) * kk; Fs = [(z + i * kk + j, z + (i + 1) * kk + j, z + (i + 1) * kk + j + 1, z + i * kk + j + 1) for z in (0, o_) for i in range(mm) for j in range(kk - 1)] + [(i * kk + e, (i + 1) * kk + e, o_ + (i + 1) * kk + e, o_ + i * kk + e) for i in range(mm) for e in (0, kk - 1)]
pon("canoa", V, Fs, "palo", True, (-1.2, -13.9, -.84)).rotation_euler = (0, 0, .07)
# (el follaje se arma arriba)
for x, y, s in ((-5.4, -7.6, 1.05), (6.9, 3.2, .8), (-12, -8, 1.1), (13.6, -10.4, .9), (-22, 2, 1.2), (-5, 11, 1.1), (11.5, 13, 1.2), (4, -31, 1.1), (-12, -24, 1.3), (25, -23, 1.2), (-9, 25, 1.4), (30, 8, 1.4), (-30, 8, 1.3)): copia(arb, x, y, x * 1.7, s)
# cosas del patio (supuesto): un cántaro a la sombra, leña y piedras
torno("cantaro2", jarro, "barro", (-1.35, -F / 2 - GR - .32, .0)); V, Fs = [], []; [vara(V, Fs, (1.35 + az.uniform(-.05, .05), -F / 2 - GR - .16 - .07 * (k % 4), .05 + .075 * (k // 4)), (2.45 + az.uniform(-.1, .1), -F / 2 - GR - .16 - .07 * (k % 4), .05 + .075 * (k // 4)), .036, .03, 8, .01) for k in range(15)]; pon("lena2", V, Fs, "palo", True); [bola("piedrita", az.uniform(.02, .06), "piedra", (az.uniform(-6, 7), az.uniform(-10, -2.6), .0), (1, .8, .6), .3, 2, None, 500 + k) for k in range(70)]
print("escena armada", round(time.time() - T0, 1), "s", flush=True)
# ---------- señales de vida al amanecer (todo supuesto). Con su propio azar, para que lo de antes no se mueva
r2 = np.random.default_rng(24)
bpy.data.collections["otra"].objects.link(bpy.data.objects.new("lumbre", bpy.data.lights.new("lumbre", "POINT"))); lu = bpy.data.objects["lumbre"]; lu.location = (PX + .25, .2, .5); lu.data.color = (1., .40, .10); lu.data.energy = 70; lu.data.shadow_soft_size = .12      # las demás casas ya prendieron su fogón
def hojas(nom, m, n, alto, abre, ancho, tallo=0.): 
    V, Fs = [], []
    for k in range(n):
        a = k * 2.4 + r2.uniform(-.3, .3); z0 = alto * (.12 + .72 * k / n) if tallo else 0.; l = alto * r2.uniform(.45, .62) if tallo else alto * r2.uniform(.7, 1.1); q = np.array([math.cos(a), math.sin(a), 0]); w = np.array([-q[1], q[0], 0]) * ancho; o = len(V); W = [(0, 0, .5), (.35 * abre, .42, 1.), (.75 * abre, .55 if tallo else .85, .8), (1.1 * abre, .38 if tallo else 1.05, .1)]
        for x, z, g_ in W: V += [tuple(q * l * x + [0, 0, z0 + l * z] - w * g_), tuple(q * l * x + [0, 0, z0 + l * z] + w * g_)]
        Fs += [(o + 2 * i, o + 2 * i + 1, o + 2 * i + 3, o + 2 * i + 2) for i in range(3)]
    if tallo: vara(V, Fs, (0, 0, -.05), (.02, .01, alto), tallo, tallo * .5, 6, .02)
    c = bpy.data.collections.new(nom); pon(nom, V, Fs, m, False, None, c); return c
milpa, tule = hojas("maizal", "milpa", 11, 1.75, 1., .045, .016), hojas("tular", "hoja", 26, 1.25, .28, .014)
flor = bpy.data.collections.new("flores"); flor.objects.link(bpy.data.objects.new("m", bpy.data.collections["mata"].objects[0].data)); [bola("petalos", .062, "flor", (.26 * math.cos(k * 2.4) * math.sqrt(k / 13), .26 * math.sin(k * 2.4) * math.sqrt(k / 13), .36 + .05 * math.sin(k * 3.1)), (1, 1, .7), .3, 2, flor, 700 + k) for k in range(13)]
seca = bpy.data.collections.new("secando"); pon("pet", [(-.9, -.6, .03), (.9, -.6, .03), (.9, .6, .03), (-.9, .6, .03)], [(0, 1, 2, 3)], "petate", False, None, seca); [bola("elote", .038, "maiz", (-.72 + .16 * (k % 10) + r2.normal(0, .02), -.42 + .17 * (k // 10) + r2.normal(0, .02), .065), (1, 2.3, 1), .06, 2, seca, 900 + k) for k in range(60)]
def siembra(col, x0, y0, nx, ny, dx, dy, e=(.8, 1.2)): [copia(col, x0 + i * dx + r2.normal(0, .06), y0 + j * dy + r2.normal(0, .06), r2.uniform(0, 6), r2.uniform(*e)) for i in range(nx) for j in range(ny)]
siembra(milpa, -23.6, -9.6, 8, 5, .62, .70); siembra(milpa, 10.4, 13.2, 6, 11, .62, .70); siembra(milpa, -6.9, 15.2, 8, 9, .62, .70); siembra(milpa, 17.5, -9.6, 8, 4, .62, .7); siembra(flor, 1.9, -10.2, 6, 3, .42, .42); siembra(flor, -6.9, 3.2, 9, 3, .45, .42); siembra(flor, 10.2, 7.2, 12, 3, .45, .45); siembra(flor, -24, 7.4, 14, 3, .45, .45)
for x in np.arange(-112, 112, 13.):      # milpas y flores entre las casas de más lejos
    for y in np.arange(33, 146, 13.):
        q = r2.random(); X_, Y_ = x + r2.uniform(-3, 3), y + r2.uniform(-3, 3)
        if q < .62: siembra(milpa, X_, Y_, 8, 6, .78, .85, (.9, 1.35))
        elif q < .78: siembra(flor, X_, Y_, 9, 5, .7, .7, (1., 1.6))
for y, s_ in ((-12.75, 1), (-18.25, -1), (23.1, 1), (28.9, -1)): [copia(tule, x + r2.uniform(-.3, .3), y + r2.uniform(-.25, .25), r2.uniform(0, 6), r2.uniform(.6, 1.25)) for x in np.arange(-70, 72, .55) if r2.random() < .55 and not (.2 < x < 3.2 and y == -12.75)]
[copia(seca, x, y, g_) for x, y, g_ in ((2.9, -5.2, .12), (4.6, -3.1, 1.6), (-13.2, -4.2, .1), (13.2, -4.4, -.1), (3.4, 12.4, .05), (18.4, 11.5, .2), (-16, 9.6, .1))]
canoa = bpy.data.collections.new("canoas"); [canoa.objects.link(bpy.data.objects.new("casco", bpy.data.objects["canoa"].data))]
def carga(x, y, gira, que): copia(canoa, x, y, gira); e = C.objects[-1]; e.location.z = -.84; R_ = Matrix.Rotation(gira, 3, "Z"); [(lambda p, o: (setattr(o, "location", p)))(Vector((x, y, -.84)) + R_ @ Vector((u_, r2.uniform(-.08, .08), .16)), (copia(col_, 0, 0, r2.uniform(0, 6), e_), C.objects[-1])[1]) for u_, col_, e_ in que]
fl, ve = [(u_, flor, 1.15) for u_ in np.arange(-1.3, 1.4, .34)], [(u_, bpy.data.collections["mata"], 1.) for u_ in np.arange(-1.4, .3, .3)] + [(u_, flor, .9) for u_ in (.6, .95, 1.3)]
carga(3.9, -13.55, .05, fl); carga(12.5, -16.2, -.12, ve); carga(-9.5, -16.6, .16, ve); carga(20, -13.7, .02, fl)
print("con vida", len(C.objects), "objetos", round(time.time() - T0, 1), "s", flush=True)
# ---------- luces
def luz(nom, tipo, fuerza, color, sitio=(0, 0, 0), tam=.0): d = bpy.data.lights.new(nom, tipo); d.energy = fuerza; d.color = color; o = bpy.data.objects.new(nom, d); o.location = sitio; C.objects.link(o); return o
sol = luz("sol", "SUN", 15., (1., .66, .36)); sol.data.angle = .02; sol.rotation_euler = SOL.to_track_quat("Z", "Y").to_euler(); fu = [luz("f%d" % k, "POINT", w, (1., .46, .14), p) for k, (w, p) in enumerate(((28, (FO.x - .13, FO.y - .21, .27)), (18, (FO.x + .24, FO.y + .02, .28)), (18, (FO.x - .15, FO.y + .20, .29))))]
for o in fu: o.data.shadow_soft_size = .07
def nube():      # una nube baja entre el sol y el barrio, con un claro: el primer rayo cae en el patio de «Esta casa»
    c_ = Vector((.4, -2.6, 1.6)) + SOL * 170; o = pon("nube", [(-190, -60, 0), (190, -60, 0), (190, 60, 0), (-190, 60, 0)], [(0, 1, 2, 3)], "agua"); o.location = c_; o.rotation_euler = SOL.to_track_quat("Z", "Y").to_euler(); m = bpy.data.materials.new("nube"); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); s, t_, co, mp, g, rp = (N.new(k) for k in ("ShaderNodeOutputMaterial", "ShaderNodeBsdfTransparent", "ShaderNodeTexCoord", "ShaderNodeMapping", "ShaderNodeTexGradient", "ShaderNodeValToRGB"))
    g.gradient_type = "SPHERICAL"; mp.inputs["Scale"].default_value = (1 / 19, 1 / (27 * math.sin(AL)), 1); K.new(co.outputs["Object"], mp.inputs[0]); K.new(mp.outputs[0], g.inputs[0]); K.new(g.outputs[0], rp.inputs[0]); rp.color_ramp.interpolation = "EASE"; rp.color_ramp.elements[0].color = (.42, .37, .36, 1); rp.color_ramp.elements[1].color = (1, 1, 1, 1); rp.color_ramp.elements[1].position = .55; K.new(rp.outputs[0], t_.inputs[0]); K.new(t_.outputs[0], s.inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    for k in ("camera", "glossy", "diffuse", "transmission"): setattr(o, "visible_" + k, False)
nube(); mu = bpy.data.worlds.new("cielo"); E.world = mu; mu.use_nodes = True; N, K = mu.node_tree.nodes, mu.node_tree.links; bg = next(n for n in N if n.type == "BACKGROUND")
def cielo():      # dorado del lado del sol, lila del otro, azul arriba; nubes delgadas que ya agarraron color
    co, se = N.new("ShaderNodeTexCoord"), N.new("ShaderNodeSeparateXYZ"); K.new(co.outputs["Generated"], se.inputs[0]); X_, Y_, Z_ = se.outputs
    def ma(op, *z): q = N.new("ShaderNodeMath"); q.operation = op; [K.new(s, q.inputs[i]) if hasattr(s, "node") else setattr(q.inputs[i], "default_value", s) for i, s in enumerate(z)]; return q.outputs[0]
    def rampa(*k): q = N.new("ShaderNodeValToRGB"); e = q.color_ramp.elements; [e.new(p) for p, _ in k[1:-1]]; [(setattr(x, "position", p), setattr(x, "color", (*c, 1))) for x, (p, c) in zip(e, k)]; K.new(Z_, q.inputs[0]); return q.outputs[0]
    def mz(x, y, f): q = N.new("ShaderNodeMix"); q.data_type = "RGBA"; e = [s for s in q.inputs if s.enabled]; [K.new(s, i) if hasattr(s, "node") else setattr(i, "default_value", s) for i, s in zip(e, (f, x, y))]; return next(s for s in q.outputs if s.enabled)
    lado = ma("MULTIPLY_ADD", ma("ADD", ma("MULTIPLY", X_, math.sin(AZ)), ma("MULTIPLY", Y_, math.cos(AZ))), .5, .5); w = ma("POWER", ma("MAXIMUM", lado, 0.), 1.7)
    fr = rampa((0., (.56, .50, .62)), (.10, (.52, .55, .74)), (.30, (.25, .41, .70)), (.80, (.09, .20, .47))); ca = rampa((0., (1., .56, .24)), (.08, (1., .62, .36)), (.24, (.72, .58, .60)), (.70, (.15, .27, .52))); c = mz(fr, ca, w)
    v = N.new("ShaderNodeCombineXYZ"); d = ma("ADD", ma("MAXIMUM", Z_, 0.), .09); K.new(ma("DIVIDE", X_, d), v.inputs[0]); K.new(ma("DIVIDE", Y_, d), v.inputs[1]); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.34, .95, 1); mp.inputs["Rotation"].default_value = (0, 0, .5); K.new(v.outputs[0], mp.inputs[0]); no = N.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 1.1; no.inputs["Detail"].default_value = 7.; no.inputs["Roughness"].default_value = .58; K.new(mp.outputs[0], no.inputs["Vector"])
    f = ma("MULTIPLY", ma("MINIMUM", ma("MAXIMUM", ma("MULTIPLY", ma("SUBTRACT", no.outputs[0], .52), 5.), 0.), 1.), ma("MINIMUM", ma("MAXIMUM", ma("MULTIPLY", Z_, 9.), 0.), .72)); return mz(c, mz((.60, .52, .62, 1), (1., .60, .40, 1), w), f)
K.new(cielo(), bg.inputs[0])
def luces(dia, fuego, brasa=0.): em_.inputs[1].default_value = brasa; sol.hide_render = not dia; bg.inputs["Strength"].default_value = .74 if dia else 0.; lu.hide_render = not dia; [setattr(o, "hide_render", not fuego) for o in fu]
# ---------- cámara: del aire a la puerta y adentro. Encuadre cuadrado: el celular usa el alto y la PC el ancho
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); C.objects.link(cam); E.camera = cam; cam.data.sensor_fit = "HORIZONTAL"; cam.data.clip_start = .03; cam.data.clip_end = 900
RUTA = [(0, (-13, -27, 19.5), (2.5, 8, 3), 62), (.30, (-7.4, -16.6, 11.5), (.3, -1.2, .6), 61), (.55, (-2.6, -8.2, 3.6), (-.2, -1.6, 1.1), 64), (.75, (-.75, -4.3, 1.75), (-.3, -.8, 1.05), 70), (.88, (-.55, -2.35, 1.5), (0, .4, .85), 76), (1, (-.62, -1.38, 1.42), (.22, .45, .62), 80)]
def en(t):
    T = [k[0] for k in RUTA]; i = min(max(int(np.searchsorted(T, t, "right")) - 1, 0), len(T) - 2); f = (t - T[i]) / (T[i + 1] - T[i]); Q = [np.array([*k[1], *k[2], k[3]], float) for k in RUTA]; m = lambda j: (Q[min(j + 1, len(Q) - 1)] - Q[max(j - 1, 0)]) / (T[min(j + 1, len(Q) - 1)] - T[max(j - 1, 0)]) * (0 if j in (0, len(Q) - 1) else 1); h = T[i + 1] - T[i]; f2, f3 = f * f, f ** 3; return (2 * f3 - 3 * f2 + 1) * Q[i] + (f3 - 2 * f2 + f) * h * m(i) + (-2 * f3 + 3 * f2) * Q[i + 1] + (f3 - f2) * h * m(i + 1)
def mira(t): q = en(t); cam.location = q[:3]; cam.rotation_euler = (Vector(q[3:6]) - Vector(q[:3])).to_track_quat("-Z", "Y").to_euler(); cam.data.angle = math.radians(q[6]); bpy.context.view_layer.update()
def pinta(nom, px, sp, expo, alto=None, crudo=False, guarda=True, exr=False):
    r = E.render; r.engine = "CYCLES"; c = E.cycles; c.device = "GPU"; c.samples = sp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = not crudo; c.denoiser = "OPTIX"; c.max_bounces = 8; c.diffuse_bounces = 6; c.sample_clamp_indirect = 6; r.resolution_x = px; r.resolution_y = alto or px; r.resolution_percentage = 100; E.view_settings.view_transform = "Raw" if crudo else "Standard"; E.view_settings.exposure = expo; r.image_settings.file_format = "OPEN_EXR" if exr else "PNG"; r.image_settings.color_depth = "16" if exr else "8"; r.image_settings.color_mode = "RGB"; r.use_persistent_data = guarda; r.filepath = str(SAL / nom); t = time.time(); bpy.ops.render.render(write_still=True); print(nom, px, sp, round(time.time() - t, 1), "s", flush=True)
def po(v): m = cam.matrix_world.inverted(); q = m @ Vector(v); a = math.tan(cam.data.angle / 2); return [round((q[0] / -q[2] / a + 1) / 2, 4), round((1 - q[1] / -q[2] / a) / 2, 4)], -q[2]
def delpatio(): cam.location = (-10.5, -16, 12.5); cam.rotation_euler = (Vector((6, -6, -4.2)) - Vector((-10.5, -16, 12.5))).to_track_quat("-Z", "Y").to_euler(); cam.data.angle = math.radians(78); bpy.context.view_layer.update()
def crudo(nom):      # de EXR a numpy, para empacar fuera de Blender
    im = bpy.data.images.load(str(SAL / (nom + ".exr"))); w, h = im.size; Z = np.array(im.pixels[:], "f4").reshape(h, w, -1)[::-1, :, :3]; np.save(SAL / (nom + ".npy"), Z.astype("f2")); bpy.data.images.remove(im); print(nom, "de", float(Z.min()), "a", float(Z.max()), flush=True); return Z
def lugares(n=1024):      # dónde queda cada cosa en la foto y a qué hondura está cada punto (0.8 / metros)
    mira(1); m = bpy.data.materials.new("hondo"); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); s, e, c, d = N.new("ShaderNodeOutputMaterial"), N.new("ShaderNodeEmission"), N.new("ShaderNodeCameraData"), N.new("ShaderNodeMath"); d.operation = "DIVIDE"; d.inputs[0].default_value = .8; K.new(c.outputs["View Z Depth"], d.inputs[1]); K.new(d.outputs[0], e.inputs[0]); K.new(e.outputs[0], s.inputs[0])
    vl = bpy.context.view_layer; vl.material_override = m; antes = E.view_settings.view_transform; pinta("hondo.exr", n, 16, 0., crudo=True, exr=True); vl.material_override = None; E.view_settings.view_transform = antes
    Z = crudo("hondo")[..., 0]; print("hondo", Z.min(), Z.max(), "en el fogón", Z[int(.636 * n), int(.541 * n)], flush=True)
    d = {k: po(v)[0] for k, v in dict(fogon=(FO.x, FO.y, .06), llama=(FO.x, FO.y, .47), metate=(-.42, .80, .25), petate=(.95, -.55, .06)).items()}; d["hf"] = round(.8 / po((FO.x, FO.y, .1))[1], 4); mira(0); d["casa1"] = po((0, -.6, 3.75))[0]; d["casa2"] = po((6.35, -8.1, 3.0))[0]; delpatio(); d["patio1"] = po((0, -.6, 3.75))[0]; d["patio2"] = po((6.35, -8.1, 3.0))[0]; (SAL / "lugares.json").write_text(json.dumps(d), "utf8"); print(d, flush=True)
def hondura(nom, px):      # rojo: qué tan lejos, en escala que rinde de 1 a 900 m; verde: agua
    m = bpy.data.materials.get("lejos")
    if not m:
        m = bpy.data.materials.new("lejos"); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); s, e, c, d, g, a_ = (N.new("ShaderNode" + k) for k in ("OutputMaterial", "Emission", "CameraData", "Math", "CombineColor", "NewGeometry")); d.operation = "LOGARITHM"; d.inputs[1].default_value = 900.; K.new(c.outputs["View Z Depth"], d.inputs[0]); K.new(d.outputs[0], g.inputs[0])
        p = N.new("ShaderNodeSeparateXYZ"); K.new(a_.outputs["Position"], p.inputs[0]); q = [N.new("ShaderNodeMath") for _ in range(3)]; [setattr(x, "operation", "COMPARE") for x in q[:2]]; q[2].operation = "MAXIMUM"; [K.new(p.outputs[2], x.inputs[0]) for x in q[:2]]; q[0].inputs[1].default_value = -.75; q[0].inputs[2].default_value = .004; q[1].inputs[1].default_value = -1.7; q[1].inputs[2].default_value = .004; K.new(q[0].outputs[0], q[2].inputs[0]); K.new(q[1].outputs[0], q[2].inputs[1]); K.new(q[2].outputs[0], g.inputs[1]); K.new(g.outputs[0], e.inputs[0]); K.new(e.outputs[0], s.inputs[0])
    vl = bpy.context.view_layer; vl.material_override = m; f = bg.inputs["Strength"].default_value; l_ = list(bg.inputs[0].links); [K_.remove(x) for K_ in (E.world.node_tree.links,) for x in l_]; bg.inputs[0].default_value = (1, 0, 0, 1); bg.inputs["Strength"].default_value = 1.; w_ = E.view_settings.view_transform; pinta(nom, px, 12, 0., crudo=True, guarda=False); vl.material_override = None; E.view_settings.view_transform = w_; bg.inputs["Strength"].default_value = f; E.world.node_tree.links.new(CIELO, bg.inputs[0])
def escena():      # lo que la página necesita para poner el humo en su sitio: por dónde va la cámara y dónde hay techos
    mira(0); V_ = [];
    for x, y, z, e in HUMOS[1:]:
        p, d = po((x, y, z)); 0 < p[0] < 1 and .1 < p[1] < 1 and d > 0 and V_.append((round(x, 2), round(y, 2), round(z, 2), round(e, 2)))
    J = json.loads((SAL / "lugares.json").read_text("utf8")) if (SAL / "lugares.json").exists() else {}; J.update(ruta=[[k[0], *k[1], *k[2], k[3]] for k in RUTA], humos=[HUMOS[0], *V_], sol=[round(v, 4) for v in SOL], casa1=po((0, -.6, 3.75))[0], casa2=po((6.35, -8.1, 3.0))[0]); (SAL / "lugares.json").write_text(json.dumps(J), "utf8"); print("techos con humo a la vista:", len(V_), flush=True)
CIELO = bg.inputs[0].links[0].from_socket
pr = bpy.context.preferences.addons["cycles"].preferences
for k in ("OPTIX", "CUDA"):
    try: pr.compute_device_type = k; pr.get_devices(); [setattr(d, "use", d.type == k) for d in pr.devices]; print("tarjeta", k, [d.name for d in pr.devices if d.use], flush=True); break
    except Exception as e: print(k, e)
EX, EA = -.35, 2.5      # exposición de afuera y de adentro
for w in A[1:]:
    p = w.split(":")
    if p[0] == "prueba":
        luces(True, False); [(mira(t), pinta(f"p-{int(t * 100):03d}.png", 640, 48, EX if t < .8 else EA)) for t in (0, .3, .55, .75, .88)]; mira(1); pinta("p-dia.png", 800, 128, 2.5); luces(False, True); pinta("p-fuego.png", 800, 128, 0.); luces(False, False, 14.); pinta("p-brasa.png", 800, 128, 0.); lugares()
    if p[0] == "capas":
        px = int(p[1]); mira(1); lejos = [o for o in C.objects if o.instance_type == "COLLECTION" and o.location.length > 12]; [setattr(o, "hide_render", True) for o in lejos]      # desde adentro no se ve el barrio: no se carga
        luces(True, False); pinta("dia.exr", px, 400, 0., guarda=False, exr=True); luces(False, True); pinta("fuego.exr", px, 300, 0., guarda=False, exr=True); luces(False, False, 14.); pinta("brasa.exr", px, 400, 0., guarda=False, exr=True); [crudo(k) for k in ("dia", "fuego", "brasa")]; lugares(); [setattr(o, "hide_render", False) for o in lejos]
    if p[0] == "aire": luces(True, False); mira(0); pinta("aire.png", int(p[1]), 160, EX, guarda=False); hondura("aire-h.png", 1024); escena()
    if p[0] == "ver": luces(True, False); [(mira(t), pinta(f"v-{AMANECER}-{int(t * 100):03d}.png", int(p[1]), 48, EX)) for t in ((0, .3, .55, .75) if len(p) < 3 else (float(p[2]),))]
    if p[0] == "lugares": lugares()
    if p[0] == "patio": luces(True, False); delpatio(); pinta("patio.png", int(p[1]), 128, EX, guarda=False)
    if p[0] == "bajada": luces(True, False); [(mira(k / 143), pinta(f"b-{k:03d}.png", int(p[1]), 64, np.interp(k / 143, [0, .72, .95, 1], [EX, EX, EA, EA])), hondura(f"h-{k:03d}.png", 270)) for k in range(int(p[2]), int(p[3]) + 1)]
print("listo", round(time.time() - T0, 1), "s", flush=True)
