"""probar-pesado.py — comprueba que pesado.py se detiene solo. Ligera: nunca pide más de 0.4 GB; 10 s, sin turno."""
import subprocess, sys, os, pathlib, time
P = [sys.executable, "-X", "utf8", str(pathlib.Path(__file__).with_name("pesado.py"))]; sin = {k: v for k, v in os.environ.items() if k != "TURNO_RANURA"}; mal = 0
def di(q, ok, d=""): global mal; mal += not ok; print("  bien " if ok else "  FALLA", q, "|", d.strip().replace("\n", " · ")[-150:])
def corre(*a, **k): r = subprocess.run([*P, *a], capture_output=True, text=True, encoding="utf8", env=sin, **k); return r.returncode, r.stdout + r.stderr
py = lambda s: [sys.executable, "-c", s]
crece = "import time\nx=[]\nfor i in range(40): x.append(bytearray(b'1')*(20<<20)); print(i, flush=True); time.sleep(%s)"
c, s = corre(*py("print(1)")); di("sin turno no arranca", c == 2 and "sin turno" in s, s)
c, s = corre("--gb", "9", *py("print(1)")); di("no deja subir el tope de memoria", c == 2, s)
c, s = corre("--disco", "5", *py("print(1)")); di("no deja bajar el piso de disco", c == 2, s)
c, s = corre("--prueba", "--gb", "0.4", *py("print('hola')")); di("un proceso normal termina bien", c == 0 and "hola" in s, s)
c, s = corre("--prueba", "--gb", "0.4", *py("raise SystemExit(7)")); di("respeta la salida del programa", c == 7, s)
c, s = corre("--prueba", "--gb", "0.4", *py(crece % ".12")); di("cerca del tope de memoria se detiene solo", c == 3 and "ME DETENGO" in s, s)
c, s = corre("--prueba", "--gb", "0.4", *py(crece % "0")); di("si crece de golpe, Windows no le da más del tope", c != 0 and "\n39" not in s, s)
c, s = corre("--prueba", "--gb", "0.4", *py("import subprocess,sys; sys.exit(subprocess.call([sys.executable,'-c',%r]))" % (crece % ".12"))); di("también cuenta a los hijos", c == 3, s)
c, s = corre("--prueba", "--gb", "0.4", "--disco", "100000", *py("print(1)")); di("sin disco suficiente no arranca", c == 2 and "disco" in s, s)
a = subprocess.Popen([*P, "--prueba", "--gb", "0.4", *py("import time; time.sleep(3)")], env=sin, stdout=subprocess.DEVNULL); time.sleep(1); c, s = corre("--prueba", "--gb", "0.4", *py("print(1)")); a.wait(); di("uno a la vez", c == 2 and "uno a la vez" in s, s)
print("TODO BIEN" if not mal else f"{mal} FALLAS"); sys.exit(bool(mal))
