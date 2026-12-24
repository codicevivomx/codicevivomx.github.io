"""pesado.py [--gb 6] [--disco 20] <programa> [datos…] — corre UN proceso pesado (con todos sus hijos) sin poner en riesgo la PC, que es de todos los chats.
  Siempre dentro de un turno, abra o no Chrome o Blender, desde la raíz del repo:
  CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs <marca> "python historia/tenochtitlan/dia-claro/fuentes/pesado.py <programa> …"
· No arranca sin turno, si ya hay otro pesado de este carril o si falta disco.
· --chrome (solo para captura.mjs; autorizado por Gato el 24 dic): arranca con más de 20.5 GB de disco y al menos 4 GB de memoria libre, y se detiene si C: baja a 20.2.
· Memoria: 6 GB entre el programa y todos sus hijos. Windows no les da más; al llegar a 90 % se detiene solo.
· Reserva de Windows (24 dic, 14:18): cuando lo comprometido por toda la PC pasa de 90 % del límite, Windows agranda pagefile.sys en C: y se come el disco de todos
  (ese día, de 20 a 30 GB en un minuto). No arranca si no caben 8 GB más (3 con --chrome) y se detiene antes de llegar ahí.
· Disco: se detiene solo antes de bajar de 20 GB libres (al quedar 2 más). También si a la PC le quedan menos de 2 GB de memoria.
Sale con lo que diga el programa; 3 si se detuvo por un tope; 2 si no arrancó. --prueba (hasta 1 GB) es para probar-pesado.py, sin turno."""
import sys, os, time, shutil, subprocess, ctypes, ctypes.wintypes as W
class Basico(ctypes.Structure): _fields_ = [("t1", ctypes.c_int64), ("t2", ctypes.c_int64), ("banderas", W.DWORD), ("min_", ctypes.c_size_t), ("max_", ctypes.c_size_t), ("activos", W.DWORD), ("afin", ctypes.c_size_t), ("prio", W.DWORD), ("clase", W.DWORD)]
class Limites(ctypes.Structure): _fields_ = [("b", Basico), ("io", ctypes.c_uint64 * 6), ("por_proceso", ctypes.c_size_t), ("total", ctypes.c_size_t), ("pico_proceso", ctypes.c_size_t), ("pico", ctypes.c_size_t)]
class Memoria(ctypes.Structure): _fields_ = [("n", W.DWORD), ("carga", W.DWORD)] + [(x, ctypes.c_uint64) for x in ("fisica", "libre", "pagina", "pagina_libre", "virtual", "virtual_libre", "ext")]
K = ctypes.WinDLL("kernel32", use_last_error=True); K.CreateJobObjectW.restype = K.GetCurrentProcess.restype = K.CreateMutexW.restype = W.HANDLE; K.CreateJobObjectW.argtypes = [ctypes.c_void_p, W.LPCWSTR]; K.CreateMutexW.argtypes = [ctypes.c_void_p, W.BOOL, W.LPCWSTR]
K.SetInformationJobObject.argtypes = [W.HANDLE, ctypes.c_int, ctypes.c_void_p, W.DWORD]; K.QueryInformationJobObject.argtypes = [W.HANDLE, ctypes.c_int, ctypes.c_void_p, W.DWORD, ctypes.c_void_p]; K.AssignProcessToJobObject.argtypes = [W.HANDLE, W.HANDLE]; K.TerminateJobObject.argtypes = [W.HANDLE, W.UINT]
def di(*a): print("pesado:", *a, flush=True)
def libre_pc(): m = Memoria(); m.n = ctypes.sizeof(m); K.GlobalMemoryStatusEx(ctypes.byref(m)); return m.libre / 2 ** 30
def reserva():      # cuántos GB más se pueden comprometer antes de que Windows agrande pagefile.sys (90 % del límite; aquí, 88)
    m = Memoria(); m.n = ctypes.sizeof(m); K.GlobalMemoryStatusEx(ctypes.byref(m)); return (m.pagina_libre - .12 * m.pagina) / 2 ** 30
def disco(): return shutil.disk_usage("C:/").free / 1e9
def main(a):
    gb, piso, prueba, chrome = 6.0, 20.0, False, False
    while a and a[0].startswith("--"):
        x = a.pop(0)
        if x == "--prueba": prueba = True
        elif x == "--chrome": chrome = True
        elif x == "--gb": gb = float(a.pop(0))
        elif x == "--disco": piso = float(a.pop(0))
        else: di("no conozco", x); return 2
    if not a: print(__doc__); return 2
    if gb > 6 or piso < 20: di("los topes solo se pueden hacer más estrictos: 6 GB de memoria y 20 GB de disco"); return 2
    if "TURNO_RANURA" not in os.environ and not (prueba and gb <= 1): di("sin turno no arranco. Fórmate con turno.mjs"); return 2
    seguro = K.CreateMutexW(None, False, f"amoxtli-pesado-{os.environ.get('CARRIL', 'G')}")      # vive mientras viva este proceso
    if ctypes.get_last_error() == 183: di("ya hay otro proceso pesado de este carril: uno a la vez"); return 2
    if chrome and not any(x.endswith("captura.mjs") for x in a[:2]): di("--chrome es solo para captura.mjs"); return 2
    entra, corta = (20.5, 20.2) if chrome else (piso + 2, piso + 2)
    if disco() <= entra: di(f"quedan {disco():.1f} GB de disco y pido más de {entra:g}: no arranco"); return 2
    if chrome and libre_pc() < 4: di(f"a la PC le quedan {libre_pc():.1f} GB de memoria y pido 4: no arranco"); return 2
    pide = 1 if prueba else 3 if chrome else 8
    if reserva() < pide: di(f"a la reserva de Windows le caben {max(0, reserva()):.1f} GB más y pido {pide}: no arranco (crecería pagefile.sys en C:)"); return 2
    j = K.CreateJobObjectW(None, None); L = Limites(); L.b.banderas = 0x200 | 0x2000; L.total = int(gb * 2 ** 30)      # tope de memoria para todos juntos; al cerrar este proceso se cierran sus hijos
    if not K.SetInformationJobObject(j, 9, ctypes.byref(L), ctypes.sizeof(L)) or not K.AssignProcessToJobObject(j, K.GetCurrentProcess()): di("no pude poner el tope de memoria: no arranco"); return 2
    def pico(): q = Limites(); K.QueryInformationJobObject(j, 9, ctypes.byref(q), ctypes.sizeof(q), None); return q.pico / 2 ** 30
    t0 = time.time(); p = subprocess.Popen(a)
    while p.poll() is None:
        m, d, r = pico(), disco(), libre_pc(); mal = f"memoria {m:.2f} de {gb:g} GB" if m > gb * .9 else f"disco {d:.1f} GB libres" if d <= corta else f"a la PC le quedan {r:.1f} GB de memoria" if r < 2 else "la reserva de Windows está por crecer en el disco" if reserva() < 0 else ""
        if mal: di(f"ME DETENGO a los {time.time() - t0:.0f} s · {mal}"); K.TerminateJobObject(j, 3)
        time.sleep(.25)
    di(f"sale {p.returncode} · {time.time() - t0:.0f} s · memoria máxima {pico():.2f} de {gb:g} GB · disco {disco():.0f} GB libres"); return p.returncode
if __name__ == "__main__": sys.stdout.reconfigure(encoding="utf8"); c = main(sys.argv[1:]); sys.stdout.flush(); os._exit(c & 0xFF)
