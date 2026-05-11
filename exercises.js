/*
  Actividades del Laboratorio HTML/CSS.
  Alcance didactico revisado:
  - HTML: de nivel basico, estructura, imagenes y enlaces.
  - CSS: de nivel basico, primer CSS con propiedades basicas.
  - Sin formularios en las actividades.
  - Solo selectores de etiqueta sencillos.
  - Sin flexbox, grid, media queries, variables CSS ni pseudoclases en las actividades.
*/

window.HTML_CSS_EXERCISES = [
  {
    code: "G01-K7M2Q9",
    title: "Portada basica 1",
    level: "",
    goal: "Completa una portada sencilla usando etiquetas vistas y estilos basicos.",
    requirements: [
      "El h1 debe decir Club de lectura.",
      "Anade un parrafo que incluya la palabra libros.",
      "El enlace debe apuntar a #info.",
      "La portada debe tener color de fondo.",
      "La portada debe tener el texto centrado."
],
    tips: [
      "Usa h1, p y a.",
      "El atributo href indica el destino del enlace.",
      "Para el fondo usa background-color y para centrar usa text-align."
],
    initialHtml: String.raw`<section>
  <h1>Mi pagina</h1>
  <p>Texto inicial de la pagina.</p>
  <a>Leer mas</a>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h1",
            "text": "Club de lectura",
            "label": "El h1 dice Club de lectura."
      },
      {
            "type": "elementExists",
            "selector": "section p",
            "label": "Existe un parrafo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "libros",
            "label": "El parrafo contiene la palabra libros."
      },
      {
            "type": "attrEquals",
            "selector": "a[href=\"#info\"]",
            "attr": "href",
            "value": "#info",
            "label": "El enlace apunta a #info."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(238, 243, 247)"
            ],
            "label": "La portada tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "La portada tiene el texto centrado."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Club de lectura</h1>
  <p>Una pagina sobre libros con contenido propio.</p>
  <a href="#info">Leer mas</a>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G01-H8P4W2",
    title: "Imagen con texto alternativo 1",
    level: "",
    goal: "Revisa una pagina con imagen y anade estilos basicos del nivel indicado.",
    requirements: [
      "La imagen debe tener atributo alt descriptivo.",
      "La imagen debe medir 250px de ancho con CSS.",
      "La ficha debe tener border-radius.",
      "El h1 debe tener color."
],
    tips: [
      "El alt va dentro de la etiqueta img.",
      "La anchura se cambia con width.",
      "Las esquinas redondeadas se hacen con border-radius."
],
    initialHtml: String.raw`<section>
  <h1>Animal favorito</h1>
  <img src="img/imagen.jpg">
  <p>Texto sobre animales.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "attrPresent",
            "selector": "img",
            "attr": "alt",
            "label": "La imagen tiene atributo alt."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "El alt no esta vacio y describe la imagen."
      },
      {
            "type": "cssAny",
            "selector": "img",
            "property": "width",
            "values": [
                  "250px"
            ],
            "label": "La imagen mide 250px de ancho."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La ficha tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "El h1 tiene color."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Animal favorito</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con animales">
  <p>Texto sobre animales.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G01-R4X8T1",
    title: "Navegacion entre paginas 1",
    level: "",
    goal: "Convierte textos de navegacion en enlaces internos entre tres paginas.",
    requirements: [
      "Debe haber tres enlaces dentro de nav.",
      "Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.",
      "El nav debe tener fondo de color.",
      "El nav debe tener texto centrado.",
      "Los enlaces deben tener margen."
],
    tips: [
      "La etiqueta a necesita href.",
      "Los enlaces internos pueden apuntar a otros archivos HTML.",
      "Usa background-color, text-align y margin."
],
    initialHtml: String.raw`<nav>
  <a>Inicio</a>
  <a>Segunda pagina</a>
  <a>Tercera pagina</a>
</nav>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 10px;
}`,
    tests: [
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Hay tres enlaces dentro de nav."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"index.html\"]",
            "attr": "href",
            "value": "index.html",
            "label": "Existe el enlace a index.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina2.html\"]",
            "attr": "href",
            "value": "pagina2.html",
            "label": "Existe el enlace a pagina2.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina3.html\"]",
            "attr": "href",
            "value": "pagina3.html",
            "label": "Existe el enlace a pagina3.html."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "background-color",
            "values": [
                  "rgb(217, 230, 242)"
            ],
            "label": "El nav tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El nav tiene texto centrado."
      },
      {
            "type": "cssNot",
            "selector": "nav a",
            "property": "margin-left",
            "value": "0px",
            "label": "Los enlaces tienen margen."
      }
],
    solutionHtml: String.raw`<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G01-Z2C7N5",
    title: "Estructura de pagina 1",
    level: "",
    goal: "Ordena una pagina con header, main y dos secciones.",
    requirements: [
      "Debe existir header con h1.",
      "Debe existir main.",
      "Debe haber dos section dentro de main.",
      "La segunda seccion debe incluir el texto organizado.",
      "main debe tener max-width de 900px.",
      "section debe tener borde y border-radius."
],
    tips: [
      "header agrupa la parte superior.",
      "main contiene el contenido principal.",
      "section separa apartados."
],
    initialHtml: String.raw`<h1>Mi aficion</h1>
<p>Contenido inicial.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Hay un header con h1."
      },
      {
            "type": "elementExists",
            "selector": "main",
            "label": "Existe main."
      },
      {
            "type": "selectorCount",
            "selector": "main section",
            "count": 2,
            "label": "Hay dos secciones dentro de main."
      },
      {
            "type": "textIncludes",
            "selector": "main section:nth-of-type(2)",
            "text": "organizado",
            "label": "La segunda seccion incluye organizado."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "section tiene borde."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "section tiene border-radius."
      }
],
    solutionHtml: String.raw`<header>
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
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G01-Q6D1L7",
    title: "Pie de pagina 1",
    level: "",
    goal: "Anade y estiliza un pie de pagina sencillo.",
    requirements: [
      "Debe existir footer.",
      "El footer debe contener el texto Lucia.",
      "El footer debe tener fondo de color.",
      "El footer debe tener color de texto.",
      "El texto del footer debe estar centrado."
],
    tips: [
      "footer va al final del contenido.",
      "El color del fondo se cambia con background-color.",
      "El texto se centra con text-align."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "footer",
            "label": "Existe footer."
      },
      {
            "type": "textIncludes",
            "selector": "footer",
            "text": "Lucia",
            "label": "El footer contiene Lucia."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "background-color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "El footer tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "color",
            "values": [
                  "rgb(255, 255, 255)"
            ],
            "label": "El footer tiene color de texto."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El texto del footer esta centrado."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Lucia</p>
</footer>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G01-B9L3V6",
    title: "CSS con errores 1",
    level: "",
    goal: "Corrige propiedades CSS basicas mal escritas.",
    requirements: [
      "Corrige background-color.",
      "Corrige padding.",
      "Corrige border-radius.",
      "Corrige color.",
      "No debe quedar la palabra backgroud en el CSS."
],
    tips: [
      "Revisa letra por letra los nombres de las propiedades.",
      "background-color cambia el fondo.",
      "padding anade espacio interior."
],
    initialHtml: String.raw`<section>
  <h1>Aviso importante</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  backgroud-color: #fff4d6;
  pading: 15px;
  border: 1px solid #cccccc;
  border-radious: 10px;
}

h1 {
  collor: #7a1f1f;
}`,
    tests: [
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(255, 244, 214)"
            ],
            "label": "La caja tiene fondo de color."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "padding-top",
            "value": "0px",
            "label": "La caja tiene padding."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La caja tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(122, 31, 31)"
            ],
            "label": "El h1 tiene color."
      },
      {
            "type": "cssNotContains",
            "text": "backgroud",
            "label": "No queda backgroud en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "pading",
            "label": "No queda pading en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "radious",
            "label": "No queda radious en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "collor",
            "label": "No queda collor en el CSS."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Aviso importante</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-F6P1A8",
    title: "Enlace externo 1",
    level: "",
    goal: "Completa una seccion con un enlace externo y estilos basicos.",
    requirements: [
      "El enlace debe apuntar a https://es.wikipedia.org/.",
      "El texto visible del enlace debe incluir Wikipedia.",
      "Debe existir una section.",
      "Los enlaces deben tener color."
],
    tips: [
      "Un enlace externo tambien usa href.",
      "El texto visible va entre <a> y </a>.",
      "Puedes dar color a todos los enlaces con el selector a."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Planetas</h1>
    <p>Busca una fuente relacionada.</p>
    <a>Fuente externa</a>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "attrEquals",
            "selector": "a[href=\"https://es.wikipedia.org/\"]",
            "attr": "href",
            "value": "https://es.wikipedia.org/",
            "label": "El enlace tiene el href pedido."
      },
      {
            "type": "textIncludes",
            "selector": "a",
            "text": "Wikipedia",
            "label": "El enlace tiene el texto pedido."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "La section tiene borde."
      },
      {
            "type": "cssAny",
            "selector": "a",
            "property": "color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "El enlace tiene color."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Planetas</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://es.wikipedia.org/">Wikipedia</a>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-X8R2K7",
    title: "Titulos y apartados 1",
    level: "",
    goal: "Organiza titulos h1, h2 y h3 dentro de una seccion.",
    requirements: [
      "Debe existir un h2 con el texto Galeria.",
      "Debe existir un h3 con el texto Imagen principal.",
      "El parrafo debe incluir imagen.",
      "El h1 debe estar centrado.",
      "h2 debe tener font-size de 24px.",
      "h3 debe tener font-size de 20px."
],
    tips: [
      "h2 y h3 sirven para organizar apartados.",
      "font-size cambia el tamano del texto.",
      "text-align centra o alinea el texto."
],
    initialHtml: String.raw`<main>
  <h1>Mi tema</h1>
  <p>Texto inicial.</p>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h2",
            "text": "Galeria",
            "label": "Existe h2 con Galeria."
      },
      {
            "type": "textIncludes",
            "selector": "h3",
            "text": "Imagen principal",
            "label": "Existe h3 con Imagen principal."
      },
      {
            "type": "textIncludes",
            "selector": "p",
            "text": "imagen",
            "label": "El parrafo incluye imagen."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El h1 esta centrado."
      },
      {
            "type": "cssAny",
            "selector": "h2",
            "property": "font-size",
            "values": [
                  "24px"
            ],
            "label": "h2 tiene font-size de 24px."
      },
      {
            "type": "cssAny",
            "selector": "h3",
            "property": "font-size",
            "values": [
                  "20px"
            ],
            "label": "h3 tiene font-size de 20px."
      }
],
    solutionHtml: String.raw`<main>
  <h1>Mi tema</h1>
  <section>
    <h2>Galeria</h2>
    <h3>Imagen principal</h3>
    <p>Este apartado contiene la palabra imagen.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-M3D9Q4",
    title: "Seccion destacada 1",
    level: "",
    goal: "Aplica una apartado sencilla a una seccion y dale estilos basicos.",
    requirements: [
      "Debe existir una section.",
      "El parrafo debe incluir importante.",
      "La seccion debe tener fondo de color.",
      "La seccion debe tener color de texto.",
      "La seccion debe tener border-radius."
],
    tips: [
      "El selector section permite aplicar estilo a las secciones.",
      "Usa un selector de etiqueta sencillo.",
      "Usa propiedades basicas: background-color, color y border-radius."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Seccion especial</h1>
    <p>Texto inicial.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "section",
            "label": "Existe una section."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "importante",
            "label": "El parrafo incluye importante."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(238, 243, 247)"
            ],
            "label": "La seccion tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "La seccion tiene color de texto."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La seccion tiene border-radius."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Seccion especial</h1>
    <p>Texto importante para destacar la seccion.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-T5V6B1",
    title: "Pagina completa basica 1",
    level: "",
    goal: "Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.",
    requirements: [
      "Debe existir header, nav, main, section y footer.",
      "Nav debe tener tres enlaces internos.",
      "La imagen debe tener alt.",
      "El parrafo debe incluir ruta.",
      "main debe tener max-width de 900px.",
      "footer debe tener texto centrado."
],
    tips: [
      "Usa solo etiquetas de estructura, enlaces, imagen, titulos y parrafos.",
      "Usa solo las etiquetas vistas en las tareas.",
      "Los estilos son los de la primera hoja CSS."
],
    initialHtml: String.raw`<h1>Viajes</h1>
<p>Falta organizar esta pagina.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Existe header con h1."
      },
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Nav tiene tres enlaces."
      },
      {
            "type": "elementExists",
            "selector": "main section",
            "label": "Existe una section."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "La imagen tiene alt descriptivo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "ruta",
            "label": "El parrafo incluye ruta."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "footer tiene texto centrado."
      }
],
    solutionHtml: String.raw`<header>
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
</footer>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-N9C3L7",
    title: "Portada basica 2",
    level: "",
    goal: "Completa una portada sencilla usando etiquetas vistas y estilos basicos.",
    requirements: [
      "El h1 debe decir Huerto escolar.",
      "Anade un parrafo que incluya la palabra plantas.",
      "El enlace debe apuntar a #huerto.",
      "La portada debe tener color de fondo.",
      "La portada debe tener el texto centrado."
],
    tips: [
      "Usa h1, p y a.",
      "El atributo href indica el destino del enlace.",
      "Para el fondo usa background-color y para centrar usa text-align."
],
    initialHtml: String.raw`<section>
  <h1>Pagina escolar</h1>
  <p>Texto inicial de la pagina.</p>
  <a>Leer mas</a>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h1",
            "text": "Huerto escolar",
            "label": "El h1 dice Huerto escolar."
      },
      {
            "type": "elementExists",
            "selector": "section p",
            "label": "Existe un parrafo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "plantas",
            "label": "El parrafo contiene la palabra plantas."
      },
      {
            "type": "attrEquals",
            "selector": "a[href=\"#huerto\"]",
            "attr": "href",
            "value": "#huerto",
            "label": "El enlace apunta a #huerto."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(240, 247, 237)"
            ],
            "label": "La portada tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "La portada tiene el texto centrado."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Huerto escolar</h1>
  <p>Una pagina sobre plantas con contenido propio.</p>
  <a href="#huerto">Leer mas</a>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G02-W4K8R2",
    title: "Imagen con texto alternativo 2",
    level: "",
    goal: "Revisa una pagina con imagen y anade estilos basicos del nivel indicado.",
    requirements: [
      "La imagen debe tener atributo alt descriptivo.",
      "La imagen debe medir 250px de ancho con CSS.",
      "La ficha debe tener border-radius.",
      "El h1 debe tener color."
],
    tips: [
      "El alt va dentro de la etiqueta img.",
      "La anchura se cambia con width.",
      "Las esquinas redondeadas se hacen con border-radius."
],
    initialHtml: String.raw`<section>
  <h1>Instrumento favorito</h1>
  <img src="img/imagen.jpg">
  <p>Texto sobre masica.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "attrPresent",
            "selector": "img",
            "attr": "alt",
            "label": "La imagen tiene atributo alt."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "El alt no esta vacio y describe la imagen."
      },
      {
            "type": "cssAny",
            "selector": "img",
            "property": "width",
            "values": [
                  "250px"
            ],
            "label": "La imagen mide 250px de ancho."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La ficha tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(75, 46, 131)"
            ],
            "label": "El h1 tiene color."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Instrumento favorito</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con masica">
  <p>Texto sobre masica.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-Q9H4M2",
    title: "Navegacion entre paginas 2",
    level: "",
    goal: "Convierte textos de navegacion en enlaces internos entre tres paginas.",
    requirements: [
      "Debe haber tres enlaces dentro de nav.",
      "Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.",
      "El nav debe tener fondo de color.",
      "El nav debe tener texto centrado.",
      "Los enlaces deben tener margen."
],
    tips: [
      "La etiqueta a necesita href.",
      "Los enlaces internos pueden apuntar a otros archivos HTML.",
      "Usa background-color, text-align y margin."
],
    initialHtml: String.raw`<nav>
  <a>Inicio</a>
  <a>Segunda pagina</a>
  <a>Tercera pagina</a>
</nav>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 10px;
}`,
    tests: [
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Hay tres enlaces dentro de nav."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"index.html\"]",
            "attr": "href",
            "value": "index.html",
            "label": "Existe el enlace a index.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina2.html\"]",
            "attr": "href",
            "value": "pagina2.html",
            "label": "Existe el enlace a pagina2.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina3.html\"]",
            "attr": "href",
            "value": "pagina3.html",
            "label": "Existe el enlace a pagina3.html."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "background-color",
            "values": [
                  "rgb(217, 230, 242)"
            ],
            "label": "El nav tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El nav tiene texto centrado."
      },
      {
            "type": "cssNot",
            "selector": "nav a",
            "property": "margin-left",
            "value": "0px",
            "label": "Los enlaces tienen margen."
      }
],
    solutionHtml: String.raw`<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-L3D7X5",
    title: "Estructura de pagina 2",
    level: "",
    goal: "Ordena una pagina con header, main y dos secciones.",
    requirements: [
      "Debe existir header con h1.",
      "Debe existir main.",
      "Debe haber dos section dentro de main.",
      "La segunda seccion debe incluir el texto equipo.",
      "main debe tener max-width de 900px.",
      "section debe tener borde y border-radius."
],
    tips: [
      "header agrupa la parte superior.",
      "main contiene el contenido principal.",
      "section separa apartados."
],
    initialHtml: String.raw`<h1>Deporte favorito</h1>
<p>Contenido inicial.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Hay un header con h1."
      },
      {
            "type": "elementExists",
            "selector": "main",
            "label": "Existe main."
      },
      {
            "type": "selectorCount",
            "selector": "main section",
            "count": 2,
            "label": "Hay dos secciones dentro de main."
      },
      {
            "type": "textIncludes",
            "selector": "main section:nth-of-type(2)",
            "text": "equipo",
            "label": "La segunda seccion incluye equipo."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "section tiene borde."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "section tiene border-radius."
      }
],
    solutionHtml: String.raw`<header>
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
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-C7L1X8",
    title: "Pie de pagina 2",
    level: "",
    goal: "Anade y estiliza un pie de pagina sencillo.",
    requirements: [
      "Debe existir footer.",
      "El footer debe contener el texto Mario.",
      "El footer debe tener fondo de color.",
      "El footer debe tener color de texto.",
      "El texto del footer debe estar centrado."
],
    tips: [
      "footer va al final del contenido.",
      "El color del fondo se cambia con background-color.",
      "El texto se centra con text-align."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "footer",
            "label": "Existe footer."
      },
      {
            "type": "textIncludes",
            "selector": "footer",
            "text": "Mario",
            "label": "El footer contiene Mario."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "background-color",
            "values": [
                  "rgb(47, 111, 62)"
            ],
            "label": "El footer tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "color",
            "values": [
                  "rgb(255, 255, 255)"
            ],
            "label": "El footer tiene color de texto."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El texto del footer esta centrado."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Mario</p>
</footer>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-N5R6T3",
    title: "CSS con errores 2",
    level: "",
    goal: "Corrige propiedades CSS basicas mal escritas.",
    requirements: [
      "Corrige background-color.",
      "Corrige padding.",
      "Corrige border-radius.",
      "Corrige color.",
      "No debe quedar la palabra backgroud en el CSS."
],
    tips: [
      "Revisa letra por letra los nombres de las propiedades.",
      "background-color cambia el fondo.",
      "padding anade espacio interior."
],
    initialHtml: String.raw`<section>
  <h1>Nota de clase</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  backgroud-color: #f2edff;
  pading: 15px;
  border: 1px solid #cccccc;
  border-radious: 10px;
}

h1 {
  collor: #4b2e83;
}`,
    tests: [
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(242, 237, 255)"
            ],
            "label": "La caja tiene fondo de color."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "padding-top",
            "value": "0px",
            "label": "La caja tiene padding."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La caja tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(75, 46, 131)"
            ],
            "label": "El h1 tiene color."
      },
      {
            "type": "cssNotContains",
            "text": "backgroud",
            "label": "No queda backgroud en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "pading",
            "label": "No queda pading en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "radious",
            "label": "No queda radious en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "collor",
            "label": "No queda collor en el CSS."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Nota de clase</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-A6K8V1",
    title: "Enlace externo 2",
    level: "",
    goal: "Completa una seccion con un enlace externo y estilos basicos.",
    requirements: [
      "El enlace debe apuntar a https://www.nationalgeographic.com.es/.",
      "El texto visible del enlace debe incluir National Geographic.",
      "Debe existir una section.",
      "Los enlaces deben tener color."
],
    tips: [
      "Un enlace externo tambien usa href.",
      "El texto visible va entre <a> y </a>.",
      "Puedes dar color a todos los enlaces con el selector a."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Ocanos</h1>
    <p>Busca una fuente relacionada.</p>
    <a>Fuente externa</a>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "attrEquals",
            "selector": "a[href=\"https://www.nationalgeographic.com.es/\"]",
            "attr": "href",
            "value": "https://www.nationalgeographic.com.es/",
            "label": "El enlace tiene el href pedido."
      },
      {
            "type": "textIncludes",
            "selector": "a",
            "text": "National Geographic",
            "label": "El enlace tiene el texto pedido."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "La section tiene borde."
      },
      {
            "type": "cssAny",
            "selector": "a",
            "property": "color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "El enlace tiene color."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Ocanos</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://www.nationalgeographic.com.es/">National Geographic</a>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G03-W2B9P4",
    title: "Titulos y apartados 2",
    level: "",
    goal: "Organiza titulos h1, h2 y h3 dentro de una seccion.",
    requirements: [
      "Debe existir un h2 con el texto Informacin.",
      "Debe existir un h3 con el texto Curiosidad.",
      "El parrafo debe incluir ocano.",
      "El h1 debe estar centrado.",
      "h2 debe tener font-size de 24px.",
      "h3 debe tener font-size de 20px."
],
    tips: [
      "h2 y h3 sirven para organizar apartados.",
      "font-size cambia el tamano del texto.",
      "text-align centra o alinea el texto."
],
    initialHtml: String.raw`<main>
  <h1>Animales marinos</h1>
  <p>Texto inicial.</p>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h2",
            "text": "Informacin",
            "label": "Existe h2 con Informacin."
      },
      {
            "type": "textIncludes",
            "selector": "h3",
            "text": "Curiosidad",
            "label": "Existe h3 con Curiosidad."
      },
      {
            "type": "textIncludes",
            "selector": "p",
            "text": "ocano",
            "label": "El parrafo incluye ocano."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El h1 esta centrado."
      },
      {
            "type": "cssAny",
            "selector": "h2",
            "property": "font-size",
            "values": [
                  "24px"
            ],
            "label": "h2 tiene font-size de 24px."
      },
      {
            "type": "cssAny",
            "selector": "h3",
            "property": "font-size",
            "values": [
                  "20px"
            ],
            "label": "h3 tiene font-size de 20px."
      }
],
    solutionHtml: String.raw`<main>
  <h1>Animales marinos</h1>
  <section>
    <h2>Informacin</h2>
    <h3>Curiosidad</h3>
    <p>Este apartado contiene la palabra ocano.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-A8K3D7",
    title: "Seccion destacada 2",
    level: "",
    goal: "Aplica una apartado sencilla a una seccion y dale estilos basicos.",
    requirements: [
      "Debe existir una section.",
      "El parrafo debe incluir sintesis.",
      "La seccion debe tener fondo de color.",
      "La seccion debe tener color de texto.",
      "La seccion debe tener border-radius."
],
    tips: [
      "El selector section permite aplicar estilo a las secciones.",
      "Usa un selector de etiqueta sencillo.",
      "Usa propiedades basicas: background-color, color y border-radius."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Resumen del tema</h1>
    <p>Texto inicial.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "section",
            "label": "Existe una section."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "sintesis",
            "label": "El parrafo incluye sintesis."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(255, 244, 214)"
            ],
            "label": "La seccion tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "color",
            "values": [
                  "rgb(122, 31, 31)"
            ],
            "label": "La seccion tiene color de texto."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La seccion tiene border-radius."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Resumen del tema</h1>
    <p>Texto sintesis para destacar la seccion.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-P4X2M5",
    title: "Pagina completa basica 2",
    level: "",
    goal: "Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.",
    requirements: [
      "Debe existir header, nav, main, section y footer.",
      "Nav debe tener tres enlaces internos.",
      "La imagen debe tener alt.",
      "El parrafo debe incluir pelcula.",
      "main debe tener max-width de 900px.",
      "footer debe tener texto centrado."
],
    tips: [
      "Usa solo etiquetas de estructura, enlaces, imagen, titulos y parrafos.",
      "Usa solo las etiquetas vistas en las tareas.",
      "Los estilos son los de la primera hoja CSS."
],
    initialHtml: String.raw`<h1>Cine</h1>
<p>Falta organizar esta pagina.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Existe header con h1."
      },
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Nav tiene tres enlaces."
      },
      {
            "type": "elementExists",
            "selector": "main section",
            "label": "Existe una section."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "La imagen tiene alt descriptivo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "pelcula",
            "label": "El parrafo incluye pelcula."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "footer tiene texto centrado."
      }
],
    solutionHtml: String.raw`<header>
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
</footer>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-N2M5Q9",
    title: "Portada basica 3",
    level: "",
    goal: "Completa una portada sencilla usando etiquetas vistas y estilos basicos.",
    requirements: [
      "El h1 debe decir Museo virtual.",
      "Anade un parrafo que incluya la palabra arte.",
      "El enlace debe apuntar a #museo.",
      "La portada debe tener color de fondo.",
      "La portada debe tener el texto centrado."
],
    tips: [
      "Usa h1, p y a.",
      "El atributo href indica el destino del enlace.",
      "Para el fondo usa background-color y para centrar usa text-align."
],
    initialHtml: String.raw`<section>
  <h1>Pagina cultural</h1>
  <p>Texto inicial de la pagina.</p>
  <a>Leer mas</a>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 20px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h1",
            "text": "Museo virtual",
            "label": "El h1 dice Museo virtual."
      },
      {
            "type": "elementExists",
            "selector": "section p",
            "label": "Existe un parrafo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "arte",
            "label": "El parrafo contiene la palabra arte."
      },
      {
            "type": "attrEquals",
            "selector": "a[href=\"#museo\"]",
            "attr": "href",
            "value": "#museo",
            "label": "El enlace apunta a #museo."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(242, 237, 255)"
            ],
            "label": "La portada tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "La portada tiene el texto centrado."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Museo virtual</h1>
  <p>Una pagina sobre arte con contenido propio.</p>
  <a href="#museo">Leer mas</a>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-V1Q6L9",
    title: "Imagen con texto alternativo 3",
    level: "",
    goal: "Revisa una pagina con imagen y anade estilos basicos del nivel indicado.",
    requirements: [
      "La imagen debe tener atributo alt descriptivo.",
      "La imagen debe medir 250px de ancho con CSS.",
      "La ficha debe tener border-radius.",
      "El h1 debe tener color."
],
    tips: [
      "El alt va dentro de la etiqueta img.",
      "La anchura se cambia con width.",
      "Las esquinas redondeadas se hacen con border-radius."
],
    initialHtml: String.raw`<section>
  <h1>Obra favorita</h1>
  <img src="img/imagen.jpg">
  <p>Texto sobre arte.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
  border: 1px solid #cccccc;
}`,
    tests: [
      {
            "type": "attrPresent",
            "selector": "img",
            "attr": "alt",
            "label": "La imagen tiene atributo alt."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "El alt no esta vacio y describe la imagen."
      },
      {
            "type": "cssAny",
            "selector": "img",
            "property": "width",
            "values": [
                  "250px"
            ],
            "label": "La imagen mide 250px de ancho."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La ficha tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(122, 31, 31)"
            ],
            "label": "El h1 tiene color."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Obra favorita</h1>
  <img src="img/imagen.jpg" alt="Imagen relacionada con arte">
  <p>Texto sobre arte.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-H7T9C3",
    title: "Navegacion entre paginas 3",
    level: "",
    goal: "Convierte textos de navegacion en enlaces internos entre tres paginas.",
    requirements: [
      "Debe haber tres enlaces dentro de nav.",
      "Los enlaces deben apuntar a index.html, pagina2.html y pagina3.html.",
      "El nav debe tener fondo de color.",
      "El nav debe tener texto centrado.",
      "Los enlaces deben tener margen."
],
    tips: [
      "La etiqueta a necesita href.",
      "Los enlaces internos pueden apuntar a otros archivos HTML.",
      "Usa background-color, text-align y margin."
],
    initialHtml: String.raw`<nav>
  <a>Inicio</a>
  <a>Segunda pagina</a>
  <a>Tercera pagina</a>
</nav>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

nav {
  padding: 10px;
}`,
    tests: [
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Hay tres enlaces dentro de nav."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"index.html\"]",
            "attr": "href",
            "value": "index.html",
            "label": "Existe el enlace a index.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina2.html\"]",
            "attr": "href",
            "value": "pagina2.html",
            "label": "Existe el enlace a pagina2.html."
      },
      {
            "type": "attrEquals",
            "selector": "nav a[href=\"pagina3.html\"]",
            "attr": "href",
            "value": "pagina3.html",
            "label": "Existe el enlace a pagina3.html."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "background-color",
            "values": [
                  "rgb(217, 230, 242)"
            ],
            "label": "El nav tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "nav",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El nav tiene texto centrado."
      },
      {
            "type": "cssNot",
            "selector": "nav a",
            "property": "margin-left",
            "value": "0px",
            "label": "Los enlaces tienen margen."
      }
],
    solutionHtml: String.raw`<nav>
  <a href="index.html">Inicio</a>
  <a href="pagina2.html">Segunda pagina</a>
  <a href="pagina3.html">Tercera pagina</a>
</nav>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G04-R6B1X8",
    title: "Estructura de pagina 3",
    level: "",
    goal: "Ordena una pagina con header, main y dos secciones.",
    requirements: [
      "Debe existir header con h1.",
      "Debe existir main.",
      "Debe haber dos section dentro de main.",
      "La segunda seccion debe incluir el texto seguridad.",
      "main debe tener max-width de 900px.",
      "section debe tener borde y border-radius."
],
    tips: [
      "header agrupa la parte superior.",
      "main contiene el contenido principal.",
      "section separa apartados."
],
    initialHtml: String.raw`<h1>Tecnologia diaria</h1>
<p>Contenido inicial.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Hay un header con h1."
      },
      {
            "type": "elementExists",
            "selector": "main",
            "label": "Existe main."
      },
      {
            "type": "selectorCount",
            "selector": "main section",
            "count": 2,
            "label": "Hay dos secciones dentro de main."
      },
      {
            "type": "textIncludes",
            "selector": "main section:nth-of-type(2)",
            "text": "seguridad",
            "label": "La segunda seccion incluye seguridad."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "section tiene borde."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "section tiene border-radius."
      }
],
    solutionHtml: String.raw`<header>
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
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-L6B2R8",
    title: "Pie de pagina 3",
    level: "",
    goal: "Anade y estiliza un pie de pagina sencillo.",
    requirements: [
      "Debe existir footer.",
      "El footer debe contener el texto Nora.",
      "El footer debe tener fondo de color.",
      "El footer debe tener color de texto.",
      "El texto del footer debe estar centrado."
],
    tips: [
      "footer va al final del contenido.",
      "El color del fondo se cambia con background-color.",
      "El texto se centra con text-align."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "footer",
            "label": "Existe footer."
      },
      {
            "type": "textIncludes",
            "selector": "footer",
            "text": "Nora",
            "label": "El footer contiene Nora."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "background-color",
            "values": [
                  "rgb(75, 46, 131)"
            ],
            "label": "El footer tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "color",
            "values": [
                  "rgb(255, 255, 255)"
            ],
            "label": "El footer tiene color de texto."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El texto del footer esta centrado."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Pagina personal</h1>
    <p>Contenido principal.</p>
  </section>
</main>
<footer>
  <p>Pagina creada por Nora</p>
</footer>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-X3M7Q5",
    title: "CSS con errores 3",
    level: "",
    goal: "Corrige propiedades CSS basicas mal escritas.",
    requirements: [
      "Corrige background-color.",
      "Corrige padding.",
      "Corrige border-radius.",
      "Corrige color.",
      "No debe quedar la palabra backgroud en el CSS."
],
    tips: [
      "Revisa letra por letra los nombres de las propiedades.",
      "background-color cambia el fondo.",
      "padding anade espacio interior."
],
    initialHtml: String.raw`<section>
  <h1>Mensaje final</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 20px;
}

section {
  backgroud-color: #eef3f7;
  pading: 15px;
  border: 1px solid #cccccc;
  border-radious: 10px;
}

h1 {
  collor: #1f3a5f;
}`,
    tests: [
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(238, 243, 247)"
            ],
            "label": "La caja tiene fondo de color."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "padding-top",
            "value": "0px",
            "label": "La caja tiene padding."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La caja tiene border-radius."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "color",
            "values": [
                  "rgb(31, 58, 95)"
            ],
            "label": "El h1 tiene color."
      },
      {
            "type": "cssNotContains",
            "text": "backgroud",
            "label": "No queda backgroud en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "pading",
            "label": "No queda pading en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "radious",
            "label": "No queda radious en el CSS."
      },
      {
            "type": "cssNotContains",
            "text": "collor",
            "label": "No queda collor en el CSS."
      }
],
    solutionHtml: String.raw`<section>
  <h1>Mensaje final</h1>
  <p>Corrige el CSS para mejorar esta caja.</p>
</section>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-D9V4K1",
    title: "Enlace externo 3",
    level: "",
    goal: "Completa una seccion con un enlace externo y estilos basicos.",
    requirements: [
      "El enlace debe apuntar a https://www.museodelprado.es/.",
      "El texto visible del enlace debe incluir Museo del Prado.",
      "Debe existir una section.",
      "Los enlaces deben tener color."
],
    tips: [
      "Un enlace externo tambien usa href.",
      "El texto visible va entre <a> y </a>.",
      "Puedes dar color a todos los enlaces con el selector a."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Historia</h1>
    <p>Busca una fuente relacionada.</p>
    <a>Fuente externa</a>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "attrEquals",
            "selector": "a[href=\"https://www.museodelprado.es/\"]",
            "attr": "href",
            "value": "https://www.museodelprado.es/",
            "label": "El enlace tiene el href pedido."
      },
      {
            "type": "textIncludes",
            "selector": "a",
            "text": "Museo del Prado",
            "label": "El enlace tiene el texto pedido."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-top-width",
            "value": "0px",
            "label": "La section tiene borde."
      },
      {
            "type": "cssAny",
            "selector": "a",
            "property": "color",
            "values": [
                  "rgb(122, 31, 31)"
            ],
            "label": "El enlace tiene color."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Historia</h1>
    <p>Busca una fuente relacionada.</p>
    <a href="https://www.museodelprado.es/">Museo del Prado</a>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-T8C1P6",
    title: "Titulos y apartados 3",
    level: "",
    goal: "Organiza titulos h1, h2 y h3 dentro de una seccion.",
    requirements: [
      "Debe existir un h2 con el texto Recomendacion.",
      "Debe existir un h3 con el texto Opinion personal.",
      "El parrafo debe incluir libro.",
      "El h1 debe estar centrado.",
      "h2 debe tener font-size de 24px.",
      "h3 debe tener font-size de 20px."
],
    tips: [
      "h2 y h3 sirven para organizar apartados.",
      "font-size cambia el tamano del texto.",
      "text-align centra o alinea el texto."
],
    initialHtml: String.raw`<main>
  <h1>Lecturas</h1>
  <p>Texto inicial.</p>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "textIncludes",
            "selector": "h2",
            "text": "Recomendacion",
            "label": "Existe h2 con Recomendacion."
      },
      {
            "type": "textIncludes",
            "selector": "h3",
            "text": "Opinion personal",
            "label": "Existe h3 con Opinion personal."
      },
      {
            "type": "textIncludes",
            "selector": "p",
            "text": "libro",
            "label": "El parrafo incluye libro."
      },
      {
            "type": "cssAny",
            "selector": "h1",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "El h1 esta centrado."
      },
      {
            "type": "cssAny",
            "selector": "h2",
            "property": "font-size",
            "values": [
                  "24px"
            ],
            "label": "h2 tiene font-size de 24px."
      },
      {
            "type": "cssAny",
            "selector": "h3",
            "property": "font-size",
            "values": [
                  "20px"
            ],
            "label": "h3 tiene font-size de 20px."
      }
],
    solutionHtml: String.raw`<main>
  <h1>Lecturas</h1>
  <section>
    <h2>Recomendacion</h2>
    <h3>Opinion personal</h3>
    <p>Este apartado contiene la palabra libro.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-Q4N9A7",
    title: "Seccion destacada 3",
    level: "",
    goal: "Aplica una apartado sencilla a una seccion y dale estilos basicos.",
    requirements: [
      "Debe existir una section.",
      "El parrafo debe incluir conclusion.",
      "La seccion debe tener fondo de color.",
      "La seccion debe tener color de texto.",
      "La seccion debe tener border-radius."
],
    tips: [
      "El selector section permite aplicar estilo a las secciones.",
      "Usa un selector de etiqueta sencillo.",
      "Usa propiedades basicas: background-color, color y border-radius."
],
    initialHtml: String.raw`<main>
  <section>
    <h1>Cierre del trabajo</h1>
    <p>Texto inicial.</p>
  </section>
</main>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}

section {
  padding: 15px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "section",
            "label": "Existe una section."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "conclusion",
            "label": "El parrafo incluye conclusion."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "background-color",
            "values": [
                  "rgb(240, 247, 237)"
            ],
            "label": "La seccion tiene fondo de color."
      },
      {
            "type": "cssAny",
            "selector": "section",
            "property": "color",
            "values": [
                  "rgb(47, 111, 62)"
            ],
            "label": "La seccion tiene color de texto."
      },
      {
            "type": "cssNot",
            "selector": "section",
            "property": "border-radius",
            "value": "0px",
            "label": "La seccion tiene border-radius."
      }
],
    solutionHtml: String.raw`<main>
  <section>
    <h1>Cierre del trabajo</h1>
    <p>Texto conclusion para destacar la seccion.</p>
  </section>
</main>`,
    solutionCss: String.raw`body {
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
}`
  },
  {
    code: "G05-W8K2H5",
    title: "Pagina completa basica 3",
    level: "",
    goal: "Reconstruye una pagina completa con estructura, imagen, enlaces y CSS basico.",
    requirements: [
      "Debe existir header, nav, main, section y footer.",
      "Nav debe tener tres enlaces internos.",
      "La imagen debe tener alt.",
      "El parrafo debe incluir bosque.",
      "main debe tener max-width de 900px.",
      "footer debe tener texto centrado."
],
    tips: [
      "Usa solo etiquetas de estructura, enlaces, imagen, titulos y parrafos.",
      "Usa solo las etiquetas vistas en las tareas.",
      "Los estilos son los de la primera hoja CSS."
],
    initialHtml: String.raw`<h1>Naturaleza</h1>
<p>Falta organizar esta pagina.</p>`,
    initialCss: String.raw`body {
  font-family: Arial, sans-serif;
  color: #222222;
  margin: 0;
  padding: 20px;
}`,
    tests: [
      {
            "type": "elementExists",
            "selector": "header h1",
            "label": "Existe header con h1."
      },
      {
            "type": "selectorCount",
            "selector": "nav a",
            "count": 3,
            "label": "Nav tiene tres enlaces."
      },
      {
            "type": "elementExists",
            "selector": "main section",
            "label": "Existe una section."
      },
      {
            "type": "attrMinLength",
            "selector": "img",
            "attr": "alt",
            "min": 8,
            "label": "La imagen tiene alt descriptivo."
      },
      {
            "type": "textIncludes",
            "selector": "section p",
            "text": "bosque",
            "label": "El parrafo incluye bosque."
      },
      {
            "type": "cssAny",
            "selector": "main",
            "property": "max-width",
            "values": [
                  "900px"
            ],
            "label": "main tiene max-width de 900px."
      },
      {
            "type": "cssAny",
            "selector": "footer",
            "property": "text-align",
            "values": [
                  "center"
            ],
            "label": "footer tiene texto centrado."
      }
],
    solutionHtml: String.raw`<header>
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
</footer>`,
    solutionCss: String.raw`body {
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
}`
  }
];


