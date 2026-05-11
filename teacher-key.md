# Clave docente - Laboratorio HTML/CSS basico

Alcance: HTML basico y CSS basico. Sin actividades de formularios, selectores avanzados, flexbox, grid, media queries, variables CSS, pseudoclases, posicionamiento ni animaciones.

## 01. G01-K7M2Q9 - Portada basica 1

**Objetivo:** Completa una portada sencilla usando etiquetas vistas y estilos basicos.

**Requisitos:**
- El h1 debe decir Club de lectura.
- Anade un parrafo que incluya la palabra libros.
- El enlace debe apuntar a #info.
- La portada debe tener color de fondo.
- La portada debe tener el texto centrado.

**Comprobaciones:**
- El h1 dice Club de lectura.
- Existe un parrafo.
- El parrafo contiene la palabra libros.
- El enlace apunta a #info.
- La portada tiene fondo de color.
- La portada tiene el texto centrado.

**Solucion HTML:**
```html
<section>
  <h1>Club de lectura</h1>
  <p>Una pagina sobre libros con contenido propio.</p>
  <a href="#info">Leer mas</a>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
  background-color: #eef3f7;
  text-align: center;
}

a {
  color: #1f3a5f;
}
```

## 02. G01-H8P4W2 - Imagen con texto alternativo 1

**Objetivo:** Revisa una pagina con imagen y anade estilos basicos del nivel indicado.

**Requisitos:**
- La imagen debe tener atributo alt descriptivo.
- La imagen debe medir 250px de ancho con CSS.
- La ficha debe tener border-radius.
- El h1 debe tener color.

**Comprobaciones:**
- La imagen tiene atributo alt.
- El alt no esta vacio y describe la imagen.
- La imagen mide 250px de ancho.
- La ficha tiene border-radius.
- El h1 tiene color.

**Solucion HTML:**
```html
<section>
  <h1>Animal favorito</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con animales">
  <p>Texto sobre animales.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

h1 {
  color: #1f3a5f;
}
```

## 03. G01-R4X8T1 - Navegacion entre paginas 1

**Objetivo:** Convierte textos de navegacion en enlaces internos entre tres paginas.

**Requisitos:**
- Debe haber tres enlaces dentro de nav.
- Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.
- El nav debe tener fondo de color.
- El nav debe tener texto centrado.
- Los enlaces deben tener margen.

**Comprobaciones:**
- Hay tres enlaces dentro de nav.
- Existe el enlace a index.html.
- Existe el enlace a pagina2.html.
- Existe el enlace a pagina3.html.
- El nav tiene fondo de color.
- El nav tiene texto centrado.
- Los enlaces tienen margen.

**Solucion HTML:**
```html
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 12px;
  background-color: #d9e6f2;
  text-align: center;
}

nav a {
  color: #1f3a5f;
  margin: 10px;
}
```

## 04. G01-Z2C7N5 - Estructura de pagina 1

**Objetivo:** Ordena una pagina con header, main y dos secciones.

**Requisitos:**
- Debe existir header con h1.
- Debe existir main.
- Debe haber dos section dentro de main.
- La segunda seccion debe incluir el texto organizado.
- main debe tener max-width de 900px.
- section debe tener borde y border-radius.

**Comprobaciones:**
- Hay un header con h1.
- Existe main.
- Hay dos secciones dentro de main.
- La segunda seccion incluye organizado.
- main tiene max-width de 900px.
- section tiene borde.
- section tiene border-radius.

**Solucion HTML:**
```html
<header>
  <h1>Mi aficion</h1>
  <p>Subtitulo breve de la web.</p>
</header>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Contenido inicial.</p>
  </section>
  <section>
    <h2>Ms informacion</h2>
    <p>Texto organizado para ampliar la informacion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #ffffff;
  padding: 15px;
  margin: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}
```

## 05. G01-Q6D1L7 - Pie de pagina 1

**Objetivo:** Anade y estiliza un pie de pagina sencillo.

**Requisitos:**
- Debe existir footer.
- El footer debe contener el texto Lucia.
- El footer debe tener fondo de color.
- El footer debe tener color de texto.
- El texto del footer debe estar centrado.

**Comprobaciones:**
- Existe footer.
- El footer contiene Lucia.
- El footer tiene fondo de color.
- El footer tiene color de texto.
- El texto del footer esta centrado.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Lucia</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}

footer {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```

## 06. G01-B9L3V6 - CSS con errores 1

**Objetivo:** Corrige propiedades CSS basicas mal escritas.

**Requisitos:**
- Corrige background-color.
- Corrige padding.
- Corrige border-radius.
- Corrige color.
- No debe quedar la palabra backgroud en el CSS.

**Comprobaciones:**
- La caja tiene fondo de color.
- La caja tiene padding.
- La caja tiene border-radius.
- El h1 tiene color.
- No queda backgroud en el CSS.
- No queda pading en el CSS.
- No queda radious en el CSS.
- No queda collor en el CSS.

**Solucion HTML:**
```html
<section>
  <h1>Aviso importante</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  background-color: #fff4d6;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

h1 {
  color: #7a1f1f;
}
```

## 07. G02-F6P1A8 - Enlace externo 1

**Objetivo:** Completa una seccion con un enlace externo y estilos basicos.

**Requisitos:**
- El enlace debe apuntar a https://es.wikipedia.org/.
- El texto visible del enlace debe incluir Wikipedia.
- Debe existir una section.
- Los enlaces deben tener color.

**Comprobaciones:**
- El enlace tiene el href pedido.
- El enlace tiene el texto pedido.
- La section tiene borde.
- El enlace tiene color.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Planetas</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://es.wikipedia.org/">Wikipedia</a>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

a {
  color: #1f3a5f;
}
```

## 08. G02-X8R2K7 - Titulos y apartados 1

**Objetivo:** Organiza titulos h1, h2 y h3 dentro de una seccion.

**Requisitos:**
- Debe existir un h2 con el texto Galeria.
- Debe existir un h3 con el texto Imagen principal.
- El parrafo debe incluir imagen.
- El h1 debe estar centrado.
- h2 debe tener font-size de 24px.
- h3 debe tener font-size de 20px.

**Comprobaciones:**
- Existe h2 con Galeria.
- Existe h3 con Imagen principal.
- El parrafo incluye imagen.
- El h1 esta centrado.
- h2 tiene font-size de 24px.
- h3 tiene font-size de 20px.

**Solucion HTML:**
```html
<main>
  <h1>Mi tema</h1>
  <section>
    <h2>Galeria</h2>
    <h3>Imagen principal</h3>
    <p>Este apartado contiene la palabra imagen.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

h1 {
  color: #1f3a5f;
  text-align: center;
}

h2 {
  font-size: 24px;
}

h3 {
  font-size: 20px;
}
```

## 09. G02-M3D9Q4 - Seccion destacada 1

**Objetivo:** Aplica una apartado sencilla a una seccion y dale estilos basicos.

**Requisitos:**
- Debe existir una section.
- El parrafo debe incluir importante.
- La seccion debe tener fondo de color.
- La seccion debe tener color de texto.
- La seccion debe tener border-radius.

**Comprobaciones:**
- Existe una section.
- El parrafo incluye importante.
- La seccion tiene fondo de color.
- La seccion tiene color de texto.
- La seccion tiene border-radius.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Seccion especial</h1>
    <p>Texto importante para destacar la seccion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

section {
  background-color: #eef3f7;
  color: #1f3a5f;
  border-radius: 10px;
}
```

## 10. G02-T5V6B1 - Pagina completa basica 1

**Objetivo:** Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.

**Requisitos:**
- Debe existir header, nav, main, section y footer.
- Nav debe tener tres enlaces internos.
- La imagen debe tener alt.
- El parrafo debe incluir ruta.
- main debe tener max-width de 900px.
- footer debe tener texto centrado.

**Comprobaciones:**
- Existe header con h1.
- Nav tiene tres enlaces.
- Existe una section.
- La imagen tiene alt descriptivo.
- El parrafo incluye ruta.
- main tiene max-width de 900px.
- footer tiene texto centrado.

**Solucion HTML:**
```html
<header>
  <h1>Viajes</h1>
  <p>Una web sencilla y organizada.</p>
</header>
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Pagina 2</a>
  <a href="pagina3.html">Pagina 3</a>
</nav>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Texto con la palabra ruta.</p>
    <img src="img/imagen.jpg" alt="Imagen de viajes">
  </section>
</main>
<footer>
  <p>Fin de la pagina</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

nav {
  text-align: center;
  padding: 12px;
  background-color: #d9e6f2;
}

nav a {
  color: #1f3a5f;
  margin: 10px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #ffffff;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

footer {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```

## 11. G02-N9C3L7 - Portada basica 2

**Objetivo:** Completa una portada sencilla usando etiquetas vistas y estilos basicos.

**Requisitos:**
- El h1 debe decir Huerto escolar.
- Anade un parrafo que incluya la palabra plantas.
- El enlace debe apuntar a #huerto.
- La portada debe tener color de fondo.
- La portada debe tener el texto centrado.

**Comprobaciones:**
- El h1 dice Huerto escolar.
- Existe un parrafo.
- El parrafo contiene la palabra plantas.
- El enlace apunta a #huerto.
- La portada tiene fondo de color.
- La portada tiene el texto centrado.

**Solucion HTML:**
```html
<section>
  <h1>Huerto escolar</h1>
  <p>Una pagina sobre plantas con contenido propio.</p>
  <a href="#huerto">Leer mas</a>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
  background-color: #f0f7ed;
  text-align: center;
}

a {
  color: #2f6f3e;
}
```

## 12. G02-W4K8R2 - Imagen con texto alternativo 2

**Objetivo:** Revisa una pagina con imagen y anade estilos basicos del nivel indicado.

**Requisitos:**
- La imagen debe tener atributo alt descriptivo.
- La imagen debe medir 250px de ancho con CSS.
- La ficha debe tener border-radius.
- El h1 debe tener color.

**Comprobaciones:**
- La imagen tiene atributo alt.
- El alt no esta vacio y describe la imagen.
- La imagen mide 250px de ancho.
- La ficha tiene border-radius.
- El h1 tiene color.

**Solucion HTML:**
```html
<section>
  <h1>Instrumento favorito</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con masica">
  <p>Texto sobre masica.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

h1 {
  color: #4b2e83;
}
```

## 13. G03-Q9H4M2 - Navegacion entre paginas 2

**Objetivo:** Convierte textos de navegacion en enlaces internos entre tres paginas.

**Requisitos:**
- Debe haber tres enlaces dentro de nav.
- Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.
- El nav debe tener fondo de color.
- El nav debe tener texto centrado.
- Los enlaces deben tener margen.

**Comprobaciones:**
- Hay tres enlaces dentro de nav.
- Existe el enlace a index.html.
- Existe el enlace a pagina2.html.
- Existe el enlace a pagina3.html.
- El nav tiene fondo de color.
- El nav tiene texto centrado.
- Los enlaces tienen margen.

**Solucion HTML:**
```html
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 12px;
  background-color: #d9e6f2;
  text-align: center;
}

nav a {
  color: #2f6f3e;
  margin: 10px;
}
```

## 14. G03-L3D7X5 - Estructura de pagina 2

**Objetivo:** Ordena una pagina con header, main y dos secciones.

**Requisitos:**
- Debe existir header con h1.
- Debe existir main.
- Debe haber dos section dentro de main.
- La segunda seccion debe incluir el texto equipo.
- main debe tener max-width de 900px.
- section debe tener borde y border-radius.

**Comprobaciones:**
- Hay un header con h1.
- Existe main.
- Hay dos secciones dentro de main.
- La segunda seccion incluye equipo.
- main tiene max-width de 900px.
- section tiene borde.
- section tiene border-radius.

**Solucion HTML:**
```html
<header>
  <h1>Deporte favorito</h1>
  <p>Subtitulo breve de la web.</p>
</header>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Contenido inicial.</p>
  </section>
  <section>
    <h2>Entrenamiento</h2>
    <p>Texto equipo para ampliar la informacion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #f4f4f4;
  padding: 15px;
  margin: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}
```

## 15. G03-C7L1X8 - Pie de pagina 2

**Objetivo:** Anade y estiliza un pie de pagina sencillo.

**Requisitos:**
- Debe existir footer.
- El footer debe contener el texto Mario.
- El footer debe tener fondo de color.
- El footer debe tener color de texto.
- El texto del footer debe estar centrado.

**Comprobaciones:**
- Existe footer.
- El footer contiene Mario.
- El footer tiene fondo de color.
- El footer tiene color de texto.
- El texto del footer esta centrado.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Mario</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}

footer {
  background-color: #2f6f3e;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```

## 16. G03-N5R6T3 - CSS con errores 2

**Objetivo:** Corrige propiedades CSS basicas mal escritas.

**Requisitos:**
- Corrige background-color.
- Corrige padding.
- Corrige border-radius.
- Corrige color.
- No debe quedar la palabra backgroud en el CSS.

**Comprobaciones:**
- La caja tiene fondo de color.
- La caja tiene padding.
- La caja tiene border-radius.
- El h1 tiene color.
- No queda backgroud en el CSS.
- No queda pading en el CSS.
- No queda radious en el CSS.
- No queda collor en el CSS.

**Solucion HTML:**
```html
<section>
  <h1>Nota de clase</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  background-color: #f2edff;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

h1 {
  color: #4b2e83;
}
```

## 17. G03-A6K8V1 - Enlace externo 2

**Objetivo:** Completa una seccion con un enlace externo y estilos basicos.

**Requisitos:**
- El enlace debe apuntar a https://www.nationalgeographic.com.es/.
- El texto visible del enlace debe incluir National Geographic.
- Debe existir una section.
- Los enlaces deben tener color.

**Comprobaciones:**
- El enlace tiene el href pedido.
- El enlace tiene el texto pedido.
- La section tiene borde.
- El enlace tiene color.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Ocanos</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://www.nationalgeographic.com.es/">National Geographic</a>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

a {
  color: #1f3a5f;
}
```

## 18. G03-W2B9P4 - Titulos y apartados 2

**Objetivo:** Organiza titulos h1, h2 y h3 dentro de una seccion.

**Requisitos:**
- Debe existir un h2 con el texto Informacin.
- Debe existir un h3 con el texto Curiosidad.
- El parrafo debe incluir ocano.
- El h1 debe estar centrado.
- h2 debe tener font-size de 24px.
- h3 debe tener font-size de 20px.

**Comprobaciones:**
- Existe h2 con Informacin.
- Existe h3 con Curiosidad.
- El parrafo incluye ocano.
- El h1 esta centrado.
- h2 tiene font-size de 24px.
- h3 tiene font-size de 20px.

**Solucion HTML:**
```html
<main>
  <h1>Animales marinos</h1>
  <section>
    <h2>Informacin</h2>
    <h3>Curiosidad</h3>
    <p>Este apartado contiene la palabra ocano.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

h1 {
  color: #1f3a5f;
  text-align: center;
}

h2 {
  font-size: 24px;
}

h3 {
  font-size: 20px;
}
```

## 19. G04-A8K3D7 - Seccion destacada 2

**Objetivo:** Aplica una apartado sencilla a una seccion y dale estilos basicos.

**Requisitos:**
- Debe existir una section.
- El parrafo debe incluir sintesis.
- La seccion debe tener fondo de color.
- La seccion debe tener color de texto.
- La seccion debe tener border-radius.

**Comprobaciones:**
- Existe una section.
- El parrafo incluye sintesis.
- La seccion tiene fondo de color.
- La seccion tiene color de texto.
- La seccion tiene border-radius.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Resumen del tema</h1>
    <p>Texto sintesis para destacar la seccion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

section {
  background-color: #fff4d6;
  color: #7a1f1f;
  border-radius: 10px;
}
```

## 20. G04-P4X2M5 - Pagina completa basica 2

**Objetivo:** Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.

**Requisitos:**
- Debe existir header, nav, main, section y footer.
- Nav debe tener tres enlaces internos.
- La imagen debe tener alt.
- El parrafo debe incluir pelcula.
- main debe tener max-width de 900px.
- footer debe tener texto centrado.

**Comprobaciones:**
- Existe header con h1.
- Nav tiene tres enlaces.
- Existe una section.
- La imagen tiene alt descriptivo.
- El parrafo incluye pelcula.
- main tiene max-width de 900px.
- footer tiene texto centrado.

**Solucion HTML:**
```html
<header>
  <h1>Cine</h1>
  <p>Una web sencilla y organizada.</p>
</header>
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Pagina 2</a>
  <a href="pagina3.html">Pagina 3</a>
</nav>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Texto con la palabra pelcula.</p>
    <img src="img/imagen.jpg" alt="Imagen de cine">
  </section>
</main>
<footer>
  <p>Fin de la pagina</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #4b2e83;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

nav {
  text-align: center;
  padding: 12px;
  background-color: #d9e6f2;
}

nav a {
  color: #4b2e83;
  margin: 10px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #ffffff;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

footer {
  background-color: #4b2e83;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```

## 21. G04-N2M5Q9 - Portada basica 3

**Objetivo:** Completa una portada sencilla usando etiquetas vistas y estilos basicos.

**Requisitos:**
- El h1 debe decir Museo virtual.
- Anade un parrafo que incluya la palabra arte.
- El enlace debe apuntar a #museo.
- La portada debe tener color de fondo.
- La portada debe tener el texto centrado.

**Comprobaciones:**
- El h1 dice Museo virtual.
- Existe un parrafo.
- El parrafo contiene la palabra arte.
- El enlace apunta a #museo.
- La portada tiene fondo de color.
- La portada tiene el texto centrado.

**Solucion HTML:**
```html
<section>
  <h1>Museo virtual</h1>
  <p>Una pagina sobre arte con contenido propio.</p>
  <a href="#museo">Leer mas</a>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
  background-color: #f2edff;
  text-align: center;
}

a {
  color: #4b2e83;
}
```

## 22. G04-V1Q6L9 - Imagen con texto alternativo 3

**Objetivo:** Revisa una pagina con imagen y anade estilos basicos del nivel indicado.

**Requisitos:**
- La imagen debe tener atributo alt descriptivo.
- La imagen debe medir 250px de ancho con CSS.
- La ficha debe tener border-radius.
- El h1 debe tener color.

**Comprobaciones:**
- La imagen tiene atributo alt.
- El alt no esta vacio y describe la imagen.
- La imagen mide 250px de ancho.
- La ficha tiene border-radius.
- El h1 tiene color.

**Solucion HTML:**
```html
<section>
  <h1>Obra favorita</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con arte">
  <p>Texto sobre arte.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

h1 {
  color: #7a1f1f;
}
```

## 23. G04-H7T9C3 - Navegacion entre paginas 3

**Objetivo:** Convierte textos de navegacion en enlaces internos entre tres paginas.

**Requisitos:**
- Debe haber tres enlaces dentro de nav.
- Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.
- El nav debe tener fondo de color.
- El nav debe tener texto centrado.
- Los enlaces deben tener margen.

**Comprobaciones:**
- Hay tres enlaces dentro de nav.
- Existe el enlace a index.html.
- Existe el enlace a pagina2.html.
- Existe el enlace a pagina3.html.
- El nav tiene fondo de color.
- El nav tiene texto centrado.
- Los enlaces tienen margen.

**Solucion HTML:**
```html
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 12px;
  background-color: #d9e6f2;
  text-align: center;
}

nav a {
  color: #4b2e83;
  margin: 10px;
}
```

## 24. G04-R6B1X8 - Estructura de pagina 3

**Objetivo:** Ordena una pagina con header, main y dos secciones.

**Requisitos:**
- Debe existir header con h1.
- Debe existir main.
- Debe haber dos section dentro de main.
- La segunda seccion debe incluir el texto seguridad.
- main debe tener max-width de 900px.
- section debe tener borde y border-radius.

**Comprobaciones:**
- Hay un header con h1.
- Existe main.
- Hay dos secciones dentro de main.
- La segunda seccion incluye seguridad.
- main tiene max-width de 900px.
- section tiene borde.
- section tiene border-radius.

**Solucion HTML:**
```html
<header>
  <h1>Tecnologia diaria</h1>
  <p>Subtitulo breve de la web.</p>
</header>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Contenido inicial.</p>
  </section>
  <section>
    <h2>Uso responsable</h2>
    <p>Texto seguridad para ampliar la informacion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #1f3a5f;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #eef3f7;
  padding: 15px;
  margin: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}
```

## 25. G05-L6B2R8 - Pie de pagina 3

**Objetivo:** Anade y estiliza un pie de pagina sencillo.

**Requisitos:**
- Debe existir footer.
- El footer debe contener el texto Nora.
- El footer debe tener fondo de color.
- El footer debe tener color de texto.
- El texto del footer debe estar centrado.

**Comprobaciones:**
- Existe footer.
- El footer contiene Nora.
- El footer tiene fondo de color.
- El footer tiene color de texto.
- El texto del footer esta centrado.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Nora</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}

footer {
  background-color: #4b2e83;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```

## 26. G05-X3M7Q5 - CSS con errores 3

**Objetivo:** Corrige propiedades CSS basicas mal escritas.

**Requisitos:**
- Corrige background-color.
- Corrige padding.
- Corrige border-radius.
- Corrige color.
- No debe quedar la palabra backgroud en el CSS.

**Comprobaciones:**
- La caja tiene fondo de color.
- La caja tiene padding.
- La caja tiene border-radius.
- El h1 tiene color.
- No queda backgroud en el CSS.
- No queda pading en el CSS.
- No queda radious en el CSS.
- No queda collor en el CSS.

**Solucion HTML:**
```html
<section>
  <h1>Mensaje final</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  background-color: #eef3f7;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

h1 {
  color: #1f3a5f;
}
```

## 27. G05-D9V4K1 - Enlace externo 3

**Objetivo:** Completa una seccion con un enlace externo y estilos basicos.

**Requisitos:**
- El enlace debe apuntar a https://www.museodelprado.es/.
- El texto visible del enlace debe incluir Museo del Prado.
- Debe existir una section.
- Los enlaces deben tener color.

**Comprobaciones:**
- El enlace tiene el href pedido.
- El enlace tiene el texto pedido.
- La section tiene borde.
- El enlace tiene color.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Historia</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://www.museodelprado.es/">Museo del Prado</a>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

a {
  color: #7a1f1f;
}
```

## 28. G05-T8C1P6 - Titulos y apartados 3

**Objetivo:** Organiza titulos h1, h2 y h3 dentro de una seccion.

**Requisitos:**
- Debe existir un h2 con el texto Recomendacion.
- Debe existir un h3 con el texto Opinion personal.
- El parrafo debe incluir libro.
- El h1 debe estar centrado.
- h2 debe tener font-size de 24px.
- h3 debe tener font-size de 20px.

**Comprobaciones:**
- Existe h2 con Recomendacion.
- Existe h3 con Opinion personal.
- El parrafo incluye libro.
- El h1 esta centrado.
- h2 tiene font-size de 24px.
- h3 tiene font-size de 20px.

**Solucion HTML:**
```html
<main>
  <h1>Lecturas</h1>
  <section>
    <h2>Recomendacion</h2>
    <h3>Opinion personal</h3>
    <p>Este apartado contiene la palabra libro.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

h1 {
  color: #2f6f3e;
  text-align: center;
}

h2 {
  font-size: 24px;
}

h3 {
  font-size: 20px;
}
```

## 29. G05-Q4N9A7 - Seccion destacada 3

**Objetivo:** Aplica una apartado sencilla a una seccion y dale estilos basicos.

**Requisitos:**
- Debe existir una section.
- El parrafo debe incluir conclusion.
- La seccion debe tener fondo de color.
- La seccion debe tener color de texto.
- La seccion debe tener border-radius.

**Comprobaciones:**
- Existe una section.
- El parrafo incluye conclusion.
- La seccion tiene fondo de color.
- La seccion tiene color de texto.
- La seccion tiene border-radius.

**Solucion HTML:**
```html
<main>
  <section>
    <h1>Cierre del trabajo</h1>
    <p>Texto conclusion para destacar la seccion.</p>
  </section>
</main>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}

section {
  background-color: #f0f7ed;
  color: #2f6f3e;
  border-radius: 10px;
}
```

## 30. G05-W8K2H5 - Pagina completa basica 3

**Objetivo:** Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.

**Requisitos:**
- Debe existir header, nav, main, section y footer.
- Nav debe tener tres enlaces internos.
- La imagen debe tener alt.
- El parrafo debe incluir bosque.
- main debe tener max-width de 900px.
- footer debe tener texto centrado.

**Comprobaciones:**
- Existe header con h1.
- Nav tiene tres enlaces.
- Existe una section.
- La imagen tiene alt descriptivo.
- El parrafo incluye bosque.
- main tiene max-width de 900px.
- footer tiene texto centrado.

**Solucion HTML:**
```html
<header>
  <h1>Naturaleza</h1>
  <p>Una web sencilla y organizada.</p>
</header>
<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Pagina 2</a>
  <a href="pagina3.html">Pagina 3</a>
</nav>
<main>
  <section>
    <h2>Presentacion</h2>
    <p>Texto con la palabra bosque.</p>
    <img src="img/imagen.jpg" alt="Imagen de naturaleza">
  </section>
</main>
<footer>
  <p>Fin de la pagina</p>
</footer>
```

**Solucion CSS:**
```css
body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

header {
  background-color: #2f6f3e;
  color: #ffffff;
  text-align: center;
  padding: 20px;
}

nav {
  text-align: center;
  padding: 12px;
  background-color: #d9e6f2;
}

nav a {
  color: #2f6f3e;
  margin: 10px;
}

main {
  max-width: 900px;
  margin: 20px auto;
}

section {
  background-color: #ffffff;
  padding: 15px;
  border: 1px solid #cccccc;
  border-radius: 10px;
}

img {
  width: 250px;
}

footer {
  background-color: #2f6f3e;
  color: #ffffff;
  text-align: center;
  padding: 15px;
}
```


