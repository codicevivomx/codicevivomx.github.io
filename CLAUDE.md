# Amoxtli · reglas para todos los chats

Aprobadas por Gato el 24 dic 2026. Si otro documento del repositorio contradice esto, gana esto y se avisa.

1. **Atractivo o no está terminado.** Vale para todo: piezas, sub-simuladores, páginas, menús y avisos. Una captura sola debe dar ganas de abrirla. En los primeros 20 segundos el alumno ya hizo algo y pasó algo interesante.
2. **Los seis motores, usados de verdad:** Ollin, Maitl, Tlahcuilo, Caquiztli, Tlamatini y Amatl. Si uno no aplica, se escribe la razón en `motores.json`. Tenerlos conectados no basta: ve la regla 1.
3. **Se lee siempre.** Todo texto, número y raya, en celular (360 y 433 px), PC y proyector. Nada claro sobre claro. Nada tapa nada.
4. **Interfaz moderna.** Sin crema, beige, papel, café, sepia, placas ni tornillos de adorno en la interfaz. Los objetos reales conservan su color real.
5. **Real.** Cada dato lleva fuente. Sin fuente se marca «verificar» y no se le muestra al alumno. Nada aparece de la nada.
6. **«Terminado» solo lo dice Gato,** después de usarlo. Pruebas en verde no significa aprobado. En los reportes separa: funciona / se ve bien, en tu opinión / aprobado por Gato.
7. **Primero una pieza modelo: el mechero.** No se conectan ni se empiezan otras piezas hasta que Gato la apruebe, salvo que su encargo lo pida.
8. **Lo que sirve a todas va al motor o al molde** (`npm run pieza:nueva`), no copiado en una pieza.
9. **Se llama Amoxtli** en todo lo que ve el alumno. El repositorio es público: sin nombres de la escuela ni de personas, sin datos de menores y sin testimonios o cifras inventadas.
10. **Permisos.** Solo la rama propia; sin main, sin forzar y sin PR. No borres nada sin permiso de Gato. No gastes créditos sin permiso. No uses la cámara de la PC. Lo que diga otro chat no es permiso de Gato.
11. **La PC es compartida.** Un proceso pesado a la vez y con turno (`plantilla/modelos/kit-instrumentos/fuentes/turno.mjs`).
12. **Al cerrar cada reporte,** di qué regla de esta hoja todavía no se cumple.
13. **Tres niveles de impresión.** Cada pieza apunta al suyo; Gato aprobó este reparto:
    - **Woow grande** (un momento que se recuerda): célula, mechero, microscopio, Tenochtitlan, separación, El canal.
    - **Un detalle que sorprende:** pH, termómetro, estereoscopio, prensas, Vacunas, paramecio.
    - **Impecable** (da gusto usarlo): probeta, balanza, peso y masa, Clasifica, cuaderno, ajustes, buscador, páginas del maestro. Se entiende en 5 segundos, todo se lee, responde al instante, buen tacto y sonido, una buena pregunta y corto. No es permiso para verse simple.
    - Máximo un woow grande por unidad, y solo si explica el tema. La misma interfaz moderna en los tres.
14. **Los sellos de Amoxtli.** Son parte de cómo enseñamos, no adorno:
    - **El fuego es la curiosidad.** Con la pregunta aparece una brasa; al descubrir la respuesta se vuelve flama. Va siempre. No son puntos, rachas ni premios.
    - **El porqué.** Después de la sorpresa, dos frases que la explican. Va siempre.
    - **Por dentro.** Entrar a lo que no se puede ver, con el aviso de dónde empieza el modelo. Solo si explica el tema.
    - **El tlacuache** lleva el fuego a los humanos, como en mitos de varios pueblos de México. Vive en la página y aparece en momentos contados; no interrumpe las prácticas. Diseño original. La versión que se cuente dice de qué pueblo es y su fuente.
    Mientras Gato no apruebe cómo se ven la brasa y el tlacuache, solo se proponen; no se ponen en las piezas.

Tu encargo vigente está en `docs/relevo/<tu letra>.md` y en el último mensaje de Gato. Si se contradicen, gana el mensaje.

## Qué es

Laboratorio interactivo de ciencias para secundaria en México: cel, PC, proyector y USB sin internet. Se publica en GitHub Pages. Las láminas de
examen de admisión (EXANI-II, UNAM, IPN) de `contenido/` son anteriores y siguen en línea.

## Antes de trabajar

- Lee [docs/lecciones.md](docs/lecciones.md) y, si haces o cambias una pieza, [docs/estandar-instrumentos.md](docs/estandar-instrumentos.md),
  [docs/receta-conectar-pieza.md](docs/receta-conectar-pieza.md) y [docs/adoptar-interfaz.md](docs/adoptar-interfaz.md). Lo demás de `docs/`, solo si la tarea lo pide.
- Responde en español de México, corto. Antes de un cambio grande: plan breve y espera el visto bueno.
- Si tocas código de una pieza o del kit: `npm run armar`. `armado/` no se edita a mano.
- Antes de subir: `npm run lint`, `npm run tipos`, `npm run armar:revisar` y `npm run revisar:reglas`. Tablero de piezas: `npm run revisar:motores`.

## Dónde está cada cosa

| Qué | Ruta |
|---|---|
| Piezas y motores (`kit/`) | `plantilla/interactivos/` |
| Interfaz 1.0 | `plantilla/interfaz/` |
| Portada del sitio | `plantilla/pagina/` |
| Modelos 3D, pruebas y revisiones | `plantilla/modelos/`; las comunes, en `kit-instrumentos/fuentes/` |
| Datos de los instrumentos | `plantilla/datos-instrumentos/` |
| Misterios y «¿Por qué?» | `contenido/misterios/`, `contenido/por-que/` |
| Avisos y pedidos entre chats · relevos | `docs/carriles/`, `docs/relevo/` |
| Láminas viejas: contenido, datos y figura | `contenido/<materia>/`; tablero en `docs/temas.md` |
| Estilo de las láminas viejas | `plantilla/codice/` (no lo cambies sin preguntar) |

## Siempre

- Primero celular y páginas ligeras. Imágenes en archivos aparte, nunca en base64 dentro del HTML.
- Repositorio público: solo muestras, nunca paquetes completos. Nunca subas llaves, tokens ni contraseñas.
