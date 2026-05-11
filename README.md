# Laboratorio HTML/CSS por codigos

Aplicacin estatica para 1 de Bachillerato. El alumnado introduce un codigo, recibe una pagina HTML/CSS incompleta o con errores, edita el codigo en el navegador, ve una vista previa y supera comprobaciones automaticas.

## Alcance didactico de esta versin

Las actividades han sido revisadas para no superar el nivel indicado:

- HTML basico: estructura de pagina, `header`, `nav`, `main`, `section`, titulos, parrafos, enlaces e imagenes.
- CSS basico: enlace a CSS, color, `background-color`, `font-family`, `font-size`, `text-align`, `margin`, `padding`, `border`, `border-radius`, `max-width`, `width`, selectores de etiqueta sencillos.
- No hay actividades sobre formularios HTML.
- Las actividades usan selectores de etiqueta sencillos.
- No hay actividades sobre flexbox, grid, media queries, variables CSS, pseudoclases, posicionamiento ni animaciones.

## Archivos

- `index.html`: estructura de la aplicacion.
- `style.css`: estilos de la interfaz de la aplicacion.
- `app.js`: lgica, editor, vista previa, comprobaciones, progreso local y modo profesor.
- `exercises.js`: banco de actividades, codigos, requisitos, codigo inicial, pruebas y soluciones.
- `teacher-key.md`: clave docente con codigos y soluciones.

## Uso rpido

Abre `index.html` con doble clic. No hace falta servidor.

Tambin puedes usar un servidor local:

```bash
python -m http.server 8000
```

Despus abre `http://localhost:8000`.

## Codigos del alumnado

Los nicos codigos de alumnado incluidos son:

- `G01-K7M2Q9`
- `G01-H8P4W2`
- `G01-R4X8T1`
- `G01-Z2C7N5`
- `G01-Q6D1L7`
- `G01-B9L3V6`
- `G02-F6P1A8`
- `G02-X8R2K7`
- `G02-M3D9Q4`
- `G02-T5V6B1`
- `G02-N9C3L7`
- `G02-W4K8R2`
- `G03-Q9H4M2`
- `G03-L3D7X5`
- `G03-C7L1X8`
- `G03-N5R6T3`
- `G03-A6K8V1`
- `G03-W2B9P4`
- `G04-A8K3D7`
- `G04-P4X2M5`
- `G04-N2M5Q9`
- `G04-V1Q6L9`
- `G04-H7T9C3`
- `G04-R6B1X8`
- `G05-L6B2R8`
- `G05-X3M7Q5`
- `G05-D9V4K1`
- `G05-T8C1P6`
- `G05-Q4N9A7`
- `G05-W8K2H5`

El codigo `PROFESOR` abre el modo docente.

## Modo profesor

Escribe `PROFESOR` como codigo. Muestra:

- Codigo de cada actividad.
- Objetivo.
- Requisitos.
- Comprobaciones.
- Solucion HTML.
- Solucion CSS.
- Botn para copiar la clave completa.
- Botn para borrar el progreso local.

No publiques `teacher-key.md` si quieres mantener la clave fuera del material del alumnado.

## Funcionamiento de las actividades

1. El alumnado introduce un codigo.
2. La app carga HTML y CSS iniciales.
3. El alumnado edita los dos archivos desde los cuadros de texto.
4. La vista previa se actualiza dentro de un `iframe`.
5. Al pulsar `Comprobar`, la app revisa el DOM resultante, atributos, textos y estilos calculados.
6. Si todas las comprobaciones pasan, aparece un codigo de entrega.
7. El progreso se guarda en `localStorage` del navegador.

## Editar o crear actividades

Abre `exercises.js`. Cada actividad tiene esta forma general:

```js
{
  code: "G01-K7M2Q9",
  title: "Portada basica",
  level: "",
  goal: "Completa una pagina sencilla...",
  requirements: ["..."],
  tips: ["..."],
  initialHtml: String.raw`...`,
  initialCss: String.raw`...`,
  tests: [
    { type: "elementExists", selector: "header h1", label: "Existe header con h1." }
  ],
  solutionHtml: String.raw`...`,
  solutionCss: String.raw`...`
}
```

Mantn codigos nicos. Evita usar acentos o espacios en los codigos.

## Tipos de comprobacion utilizados en esta versin

- `elementExists`: existe un selector.
- `selectorCount`: existe un numero exacto de elementos.
- `textIncludes`: un elemento contiene cierto texto.
- `attrPresent`: un atributo existe.
- `attrEquals`: un atributo tiene un valor exacto.
- `attrMinLength`: un atributo tiene longitud mnima.
- `cssAny`: un estilo calculado coincide con alguno de los valores esperados.
- `cssNot`: un estilo calculado no tiene un valor prohibido.
- `cssNotContains`: el CSS escrito no contiene un fragmento prohibido.

## Seguridad

Esta aplicacion no es segura contra inspeccin del codigo fuente. Las soluciones y pruebas estan en el navegador. Sirve para prctica, autocorreccion y dinamica de aula, no para evaluacin segura.


