# Amoxtli · reglas para todos los chats

Aprobadas por Gato el 24 dic 2026. Si otro documento del repositorio contradice esto, gana esto y se avisa.

1. **Atractivo o no está terminado.** Vale para todo: piezas, sub-simuladores, páginas, menús y avisos. Una captura sola debe dar ganas de abrirla. En los primeros 20 segundos el alumno ya hizo algo y pasó algo interesante.
2. **Los seis motores, usados de verdad:** Ollin, Maitl, Tlahcuilo, Caquiztli, Tlamatini y Amatl. Si uno no aplica, se escribe la razón en `motores.json`. Tenerlos conectados no basta: ve la regla 1.
3. **Se lee siempre.** Todo texto, número y raya, en celular (360 y 433 px), PC y proyector. Nada claro sobre claro. Nada tapa nada.
4. **Interfaz moderna.** Sin crema, beige, papel, café, sepia, placas ni tornillos de adorno en la interfaz. Los objetos reales conservan su color real.
5. **Real.** Cada dato lleva fuente. Sin fuente se marca «verificar» y no se le muestra al alumno. Nada aparece de la nada.
6. **«Terminado» solo lo dice Gato,** después de usarlo. Pruebas en verde no significa aprobado. En los reportes separa: funciona / se ve bien, en tu opinión / aprobado por Gato.
7. **Primero, pocas piezas y completas.** Las piezas modelo son las que diga el encargo vigente de Gato en `amoxtli-reunion\`. No se conectan ni se empiezan otras, salvo que su encargo lo pida.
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
    - **La curiosidad.** Todo empieza con una pregunta que dé ganas de saber. Va siempre. Sin puntos, rachas ni premios.
    - **El porqué.** Después de la sorpresa, dos frases que la explican. Va siempre.
    - **Por dentro.** Entrar a lo que no se puede ver, con el aviso de dónde empieza el modelo. Solo si explica el tema.
    - **El tlacuache y su brasa son una metáfora de la página,** no un personaje de las prácticas. Viven solo en el panel completo que explica nuestra metodología: el fuego que lleva es la curiosidad. No los pongas en ninguna pieza. Diseño original; la versión del mito dice de qué pueblo es y su fuente. No se construye hasta que Gato apruebe cómo se ve.
15. **Los efectos son bonitos, realistas y satisfactorios.** Agua, sal, fuego, humo, luz y todo cambio de estado:
    - Se ven bien durante TODO el cambio, no solo al final. Nada aparece, salta, parpadea ni se estira feo.
    - Empiezan suave, siguen la física del tema y terminan con calma. El sonido y la luz los acompañan.
    - Si la ciencia es lenta o invisible, se puede acelerar o dibujar, y se dice que es un modelo.
    - Se revisan cuadro por cuadro y en movimiento, a 433 px. Un efecto que solo «funciona» no está terminado.
16. **Gasto** (aprobado por Gato, 31 dic):
    - Un encargo, un chat limpio. Empieza por tu relevo y docs/lecciones.md; de los demás documentos, busca y lee solo la parte que pida tu encargo.
    - La salida completa de las pruebas va a un archivo. En el chat: cuántas corrieron, cuántas fallaron, cada falla y las últimas 20 líneas. Si una prueba no terminó, no cuenta como aprobada.
    - Lo que decida algo visual se mira a tamaño completo.
    - Al terminar, o cerca de 200 mil tokens: sube, actualiza tu relevo (máximo 1 página) y di «listo para limpiar». No cortes a la mitad de un cambio.

Tu encargo vigente está en `docs/relevo/<tu letra>.md` y en el último mensaje de Gato. Si se contradicen, gana el mensaje.

## Qué es

Laboratorio interactivo de ciencias para secundaria en México: cel, PC, proyector y USB sin internet. Se publica en GitHub Pages. Las láminas de
examen de admisión (EXANI-II, UNAM, IPN) de `contenido/` son anteriores y siguen en línea.

## Antes de trabajar

- Lee completo [docs/lecciones.md](docs/lecciones.md). Si haces o cambias una pieza, de [docs/estandar-instrumentos.md](docs/estandar-instrumentos.md),
  [docs/receta-conectar-pieza.md](docs/receta-conectar-pieza.md) y [docs/adoptar-interfaz.md](docs/adoptar-interfaz.md) lee solo las secciones de tu pieza. Lo demás de `docs/`, solo si la tarea lo pide.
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
