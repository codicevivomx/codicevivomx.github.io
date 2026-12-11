// empaquetar-usb.mjs — Copia la demo del microscopio a una carpeta lista para USB (sin internet):
// rutas relativas, nada externo, servidor local incluido (Windows: PowerShell, que ya trae el sistema; Mac/Linux: Python)
// y un LEEME.txt de 5 líneas para el maestro.
//     node plantilla/modelos/microscopio/fuentes/empaquetar-usb.mjs [carpeta de salida]
// Por defecto: ~/Documents/microscopio-usb (fuera del repo).
// La página carga el código armado (microscopio-demo/armado/, ver kit-instrumentos/fuentes/armar.mjs): si quedó viejo
// respecto del código fuente, este script se detiene y pide correr «npm run armar» (así la USB nunca lleva código atrasado).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const DEMO = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "microscopio-demo");
const SALIDA = process.argv[2] || join(homedir(), "Documents", "microscopio-usb");

{
  const r = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), "..", "..", "kit-instrumentos", "fuentes", "armar.mjs"), "--revisar", "microscopio-demo"], { encoding: "utf8" });
  if (r.status !== 0) { console.error("El código armado del microscopio está viejo o falta esbuild: corre «npm install» y «npm run armar», y vuelve a empaquetar." + String.fromCharCode(10) + (r.stdout || "") + (r.stderr || "")); process.exit(1); }
}
if (existsSync(SALIDA)) {                  // solo se reemplaza un paquete anterior hecho por este script; otra carpeta no se toca
  if (!existsSync(join(SALIDA, "LEEME.txt")) || !existsSync(join(SALIDA, "servidor.ps1"))) {
    console.error(`La carpeta ${SALIDA} ya existe y no es un paquete del microscopio: elige otra salida.`);
    process.exit(1);
  }
  rmSync(SALIDA, { recursive: true, force: true });
}
mkdirSync(SALIDA, { recursive: true });
// la demo y el kit común van lado a lado, con los mismos nombres que en el repo: la página pide ../kit/ y el kit pide
// ../microscopio-demo/fuentes/ (tema.css); el servidor sirve la carpeta del paquete completa
cpSync(DEMO, join(SALIDA, "microscopio-demo"), { recursive: true });
cpSync(join(DEMO, "..", "kit"), join(SALIDA, "kit"), { recursive: true });

// ---------------------------------------------------------------- servidor local (Windows, PowerShell)
const PS1 = String.raw`# Servidor local del microscopio (solo esta computadora, sin internet). No cierres esta ventana mientras lo usas.
# -SinAbrir: no abre el navegador (para pruebas).
param([switch]$SinAbrir)
$ErrorActionPreference = "Stop"
$raiz = $PSScriptRoot
$tipos = @{ ".html"="text/html; charset=utf-8"; ".js"="text/javascript; charset=utf-8"; ".css"="text/css; charset=utf-8";
  ".glb"="model/gltf-binary"; ".webp"="image/webp"; ".png"="image/png"; ".woff2"="font/woff2"; ".txt"="text/plain; charset=utf-8"; ".json"="application/json" }
$oyente = $null
foreach ($p in 8765..8785) {
  try { $o = New-Object System.Net.HttpListener; $o.Prefixes.Add("http://localhost:$p/"); $o.Start(); $oyente = $o; $puerto = $p; break } catch { }
}
if (-not $oyente) { Write-Host "No se pudo abrir el servidor local (puertos 8765-8785 ocupados)."; Read-Host "Enter para salir"; exit 1 }
$url = "http://localhost:$puerto/microscopio-demo/index.html"
Write-Host ""
Write-Host "  Microscopio listo en $url"
Write-Host "  No cierres esta ventana mientras uses el microscopio."
Write-Host ""
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", ([Environment]::GetEnvironmentVariable("ProgramFiles(x86)") + "\Google\Chrome\Application\chrome.exe"),
  "$env:LocalAppData\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $SinAbrir) { if ($chrome) { Start-Process $chrome $url } else { Start-Process $url } }
while ($oyente.IsListening) {
  $c = $oyente.GetContext()
  try {
    $ruta = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart("/")
    if ($ruta -eq "") { $ruta = "microscopio-demo/index.html" }
    $archivo = [IO.Path]::GetFullPath((Join-Path $raiz $ruta))
    if (-not $archivo.StartsWith([IO.Path]::GetFullPath($raiz)) -or -not (Test-Path $archivo -PathType Leaf)) {
      $c.Response.StatusCode = 404
    } else {
      $bytes = [IO.File]::ReadAllBytes($archivo)
      $ext = [IO.Path]::GetExtension($archivo).ToLower()
      $c.Response.ContentType = $(if ($tipos.ContainsKey($ext)) { $tipos[$ext] } else { "application/octet-stream" })
      $c.Response.ContentLength64 = $bytes.Length
      $c.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
  } catch { $c.Response.StatusCode = 500 }
  $c.Response.Close()
}
`;
writeFileSync(join(SALIDA, "servidor.ps1"), "﻿" + PS1.replace(/\n/g, "\r\n"));
writeFileSync(join(SALIDA, "Abrir microscopio (Windows).bat"),
  "@echo off\r\nrem Abre el microscopio con el servidor local incluido (sin internet).\r\n" +
  "powershell -NoProfile -ExecutionPolicy Bypass -File \"%~dp0servidor.ps1\"\r\n");

// ---------------------------------------------------------------- Mac / Linux (Python 3, que traen casi siempre)
writeFileSync(join(SALIDA, "abrir-mac-linux.command"), `#!/bin/sh
# Abre el microscopio con un servidor local (sin internet). No cierres esta ventana mientras lo usas.
cd "$(dirname "$0")" || exit 1
PUERTO=8765
( sleep 1; (open "http://localhost:$PUERTO/microscopio-demo/index.html" 2>/dev/null || xdg-open "http://localhost:$PUERTO/microscopio-demo/index.html") ) &
python3 -m http.server $PUERTO --bind 127.0.0.1
`);

// ---------------------------------------------------------------- LEEME (5 líneas, para el maestro)
writeFileSync(join(SALIDA, "LEEME.txt"), [
  "Microscopio interactivo (Códice Vivo) - funciona sin internet.",
  "1. Copia esta carpeta completa a la computadora o úsala desde la USB.",
  "2. Abre «microscopio-demo/index.html» con Google Chrome (doble clic o arrastrándolo a Chrome).",
  "3. Si aparece un aviso de que no carga por seguridad del navegador, abre «Abrir microscopio (Windows).bat» (Mac/Linux: «abrir-mac-linux.command»): inicia un servidor local y abre Chrome solo.",
  "4. Deja abierta la ventana negra del servidor mientras uses el microscopio; ciérrala al terminar.",
].join("\r\n") + "\r\n");

// ---------------------------------------------------------------- revisión: nada externo en el paquete
const externos = [];
const recorrer = (d) => readdirSync(d).forEach((n) => {
  const f = join(d, n);
  if (statSync(f).isDirectory()) return recorrer(f);
  if (![".html", ".css", ".js", ".mjs"].includes(extname(f))) return;
  const t = readFileSync(f, "utf8");
  for (const m of t.matchAll(/(?:src|href)\s*=\s*["'](https?:)?\/\/[^"']+|url\(\s*["']?https?:\/\/[^)"']+|import\s*\(?\s*["']https?:\/\/[^"']+|fetch\(\s*["']https?:\/\/[^"']+/g)) {
    externos.push(`${relative(SALIDA, f)}: ${m[0].slice(0, 80)}`);
  }
});
recorrer(join(SALIDA, "microscopio-demo")); recorrer(join(SALIDA, "kit"));
const peso = (d) => readdirSync(d).reduce((s, n) => { const f = join(d, n); return s + (statSync(f).isDirectory() ? peso(f) : statSync(f).size); }, 0);
console.log("PAQUETE", SALIDA);
console.log("PESO_KB", Math.round(peso(SALIDA) / 1024));
console.log("EXTERNOS", externos.length ? externos.join(" | ") : "ninguno");
