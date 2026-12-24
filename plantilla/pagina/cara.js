// La cara es un dibujo que hace el sombreador sobre la cabeza: ojos, cejas y boca son números, no texturas ni huesos.
// Solo cuentas con números sueltos (nada de vec): así la misma cara se puede dibujar sin navegador en las pruebas.
// Unidades: centímetros de la cabeza en reposo (1 = 0.01), con el centro en (0, 0.735). Pinta sobre cr, cg, cb.
export const CARA = /* glsl */ `
float cr; float cg; float cb;
void tinta(float r, float g, float b, float a) { cr = mix(cr, r, a); cg = mix(cg, g, a); cb = mix(cb, b, a); }
float dentro(float d, float aa) { return smoothstep(-aa, aa, d); }
void ojo(float x, float y, float lado, float aa, float mx, float my, float cierre, float feliz, float ceja, float inclina, float ir, float ig, float ib, float pr, float pg, float pb, float pestana) {
  float ex = (x - lado * 5.55) * lado; float ey = y - 1.35;
  float d = (sqrt(ex * ex / 7.4 + ey * ey / 11.2) - 1.0) * 2.8;
  float abajo = mix(-2.75 + 0.1 * ex * ex, 0.9 - 0.2 * ex * ex, feliz);
  float arriba = mix(2.9 - 0.13 * ex * ex + inclina * ex * 0.5, mix(-1.5 + 0.16 * ex * ex, abajo, feliz) - 0.1, cierre); abajo = max(abajo, mix(-9.0, arriba, smoothstep(0.75, 1.0, cierre)));
  float s = min(-d, min(arriba - ey, ey - abajo) + max(0.0, (abajo - arriba) * 0.5));
  float alto = smoothstep(-0.6, 1.0, ey - (arriba + abajo) * 0.5 + max(0.0, abajo - arriba)); 
  float grueso = mix(0.2, 0.72, max(alto, cierre));
  tinta(0.022, 0.014, 0.018, dentro(s + grueso, aa) * step(abs(ex), 3.6));
  if (pestana > 0.5) { float qx = ex - 2.7; float qy = ey - min(arriba + 0.2, 1.7 - cierre * 2.6); float t = clamp(qx * 0.62 + qy * 0.62 * (1.0 - cierre * 1.4), 0.0, 1.0); tinta(0.022, 0.014, 0.018, dentro(0.42 * (1.0 - t * 0.7) - sqrt((qx - t * 0.8) * (qx - t * 0.8) + (qy - t * 0.7 * (1.0 - cierre * 1.6)) * (qy - t * 0.7 * (1.0 - cierre * 1.6))), aa)); }
  float v = dentro(s - 0.08, aa) * step(abs(ex), 3.6);
  float sombra = smoothstep(1.15, 0.7, min(arriba, 3.2 - 0.3 * ex * ex) - ey);
  tinta(mix(0.93, 0.56, sombra), mix(0.92, 0.6, sombra), mix(0.89, 0.72, sombra), v);
  float ix = ex - mx * lado; float iy = ey - my; float r = sqrt(ix * ix + iy * iy * 0.82);
  tinta(ir * 0.3, ig * 0.3, ib * 0.3, v * dentro(2.3 - r, aa));
  float claro = smoothstep(0.3, -1.3, iy);
  tinta(ir * (0.75 + claro), ig * (0.75 + claro), ib * (0.75 + claro), v * dentro(1.98 - r, aa));
  tinta(0.012, 0.009, 0.014, v * dentro(1.2 - r, aa));
  float bx = x - lado * 5.55 - mx + 0.68; float by = iy - 0.85;
  tinta(1.0, 1.0, 1.0, v * dentro(0.72 - sqrt(bx * bx + by * by), aa));
  bx = bx - 1.35; by = by + 1.6;
  tinta(1.0, 1.0, 1.0, v * 0.8 * dentro(0.27 - sqrt(bx * bx + by * by), aa));
  float cx = ex + 0.1; float cy = y - 6.1 - ceja - inclina * cx * 0.9 + 0.085 * cx * cx;
  tinta(pr, pg, pb, dentro(0.62 * sqrt(max(0.0, 1.0 - cx * cx / 8.2)) - abs(cy), aa) * step(cx * cx, 8.2));
}
void boca(float x, float y, float aa, float cx, float ancho, float abre, float curva, float redonda) {
  float u = (x - cx) / ancho; float u2 = min(u * u, 1.0); float r = sqrt(1.0 - u2); float yy = y + 5.1;
  float arriba = curva * (u2 - 0.45) + redonda * abre * 0.5 * r; float abajo = curva * (u2 - 0.45) - abre * r * (1.0 - 0.5 * redonda);
  float orilla = (1.0 - abs(u)) * ancho; float s = min(min(arriba - yy, yy - abajo), orilla);
  float linea = 0.34 * smoothstep(-0.35, 0.5, orilla) ;
  tinta(0.05, 0.012, 0.02, dentro(min(s, orilla) + linea, aa) * step(abs(u), 1.06));
  float v = dentro(s, aa) * smoothstep(0.15, 0.4, abre);
  tinta(0.16, 0.022, 0.035, v);
  float lx = (x - cx) / (ancho * 0.72); float ly = (yy - abajo - 0.1) / (abre * 0.42 + 0.01);
  tinta(0.72, 0.13, 0.13, v * dentro((1.0 - sqrt(lx * lx + ly * ly)) * 0.8, aa));
  tinta(0.92, 0.91, 0.88, v * smoothstep(0.7, 1.1, abre) * (1.0 - redonda) * dentro(yy - (curva * (u2 * 0.75 - 0.45) - 0.62), aa));
}
void nariz(float x, float y, float aa) {
  float ax = (x - 0.25) / 1.15; float ay = (y + 1.75) / 0.62;
  tinta(cr * 0.66, cg * 0.5, cb * 0.5, smoothstep(aa + 0.06, -aa - 0.06, sqrt(ax * ax + ay * ay) - 1.0) * step(ay, 0.45) * 0.6);
  float bx = (x + 0.35) / 0.55; float by = (y + 0.85) / 0.36;
  tinta(min(1.0, cr * 1.35 + 0.05), min(1.0, cg * 1.35 + 0.05), min(1.0, cb * 1.35 + 0.05), 0.85 * smoothstep(0.15, -0.15, sqrt(bx * bx + by * by) - 1.0));
}
void cachete(float x, float y, float lado, float fuerza, float pecas, float aa) {
  float ax = (x - lado * 8.6) / 2.5; float ay = (y + 2.6) / 1.5;
  tinta(0.85, 0.16, 0.12, fuerza * (1.0 - smoothstep(0.75, 1.0, sqrt(ax * ax + ay * ay))));
  if (pecas > 0.5) { float qx = (x - lado * 6.6) * lado; float qy = y + 2.1; float p = min(min(sqrt((qx + 1.2) * (qx + 1.2) + qy * qy), sqrt(qx * qx + (qy + 0.75) * (qy + 0.75))), sqrt((qx - 1.25) * (qx - 1.25) + (qy - 0.1) * (qy - 0.1))); tinta(0.24, 0.07, 0.03, 0.6 * dentro(0.24 - p, aa)); }
}
`;
/** Los números de una cara. Cada gesto cambia unos cuantos; lo demás se queda en reposo. */
export const REPOSADA = { miraX: 0, miraY: 0, cierreI: 0.06, cierreD: 0.06, feliz: 0, cejaI: 0, cejaD: 0, inclina: 0, bocaX: 0, ancho: 2.3, abre: 0, curva: 0.8, redonda: 0 };
