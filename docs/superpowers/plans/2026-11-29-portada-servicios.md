# Portada de servicios: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** La portada del sitio pasa a ser la página de servicios en español, `/services` es su versión en inglés, y la página actual se mueve a `/trayectoria` sin cambios.

**Architecture:** Sitio estático en GitHub Pages, sin build. Las dos páginas de servicios comparten una hoja nueva, `marca.css`. La trayectoria conserva `style.css` y `main.js` hasta el paso 2. Un test en Node, sin dependencias, lee el HTML y comprueba textos, enlaces y términos vetados.

**Tech Stack:** HTML, CSS, Google Fonts (Figtree), Node 18+ para el test, Python 3 con Pillow para la imagen de vista previa.

**Spec:** el diseño aprobado por Gonzalo el 2026-11-29 (en el chat, resumido abajo), los textos de el artefacto de salida de servicios del repo privado de la carrera y el sistema visual de el discovery de la web del mismo repo.

## Global Constraints

- Los textos se copian **literalmente** de `el artefacto de salida`. Si una frase no está ahí, no va
- Paleta: petróleo `#0E5C63`, amarillo `#F2B33D` (solo botones de WhatsApp), verde `#1A7A50` (solo la señal junto a "Si algo falla, te aviso"), tinta `#15262A`, tenue `#4E6267`, superficie `#F3F7F6`, tinte `#E2EFED`, blanco `#FFFFFF`
- Tipografía: Figtree de Google Fonts, pesos 400, 600, 700, 800. Sin monoespaciada
- WhatsApp: `https://wa.me/5492235828877?text=` con el texto codificado. ES: `Hola Gonzalo, vi tu página. En mi negocio me lleva demasiado tiempo: `. EN: `Hi Gonzalo, I saw your page. In my business this takes too much time: `
- El botón de WhatsApp aparece tres veces por página (arriba, después de los casos, cierre), más uno fijo abajo solo en pantallas de menos de 720px
- Los términos vetados de la ficha del servicio no pueden aparecer en ningún archivo del repo, que es público. El test los comprueba por huella sha256, nunca en claro
- `lang="es"` en la portada, `lang="en"` en `/services`, con `hreflang` cruzados y `canonical`
- "Ver mi LinkedIn" / "See my LinkedIn" enlaza a `https://www.linkedin.com/in/gonzalo-omar-giovannelli`
- Sin Lenis ni `main.js` en las páginas de servicios. GoatCounter se mantiene en las tres
- Sin rayas largas (— o –) en ningún texto
- Nada se commitea ni se publica sin el OK de Gonzalo

## Review Focus

1. **Un celular de 360px de ancho:** el título no se corta, los casos se apilan y el botón fijo no tapa el último botón del cierre
2. **El enlace de WhatsApp con tildes y dos puntos:** abre con el texto exacto, sin caracteres rotos (`página`, `:`)
3. **La trayectoria movida a una subcarpeta:** sus rutas a `style.css`, `main.js`, `og.png` y las anclas siguen funcionando
4. **Alguien que entra a `/servicios/`** (la dirección del primer intento) recibe un 404 de GitHub Pages, y eso es aceptable porque nunca se publicó
5. **Sin la foto todavía:** la página se ve bien con un círculo de iniciales en su lugar, para poder revisarla antes de que llegue el archivo

---

### Task 1: Mover la página actual a /trayectoria

**Files:**
- Create: `trayectoria/index.html` (el `index.html` actual, con rutas ajustadas)
- Delete: `servicios/` (el primer intento, sin commitear)
- Modify: `_config.yml` (excluir `docs` y `tests`)
- Test: `tests/portada.test.js`

**Interfaces:**
- Produces: `tests/portada.test.js`, un script de Node que sale con código 1 si falla alguna comprobación e imprime cada una. Se ejecuta con `node tests/portada.test.js`. Las tareas 2 y 3 le agregan comprobaciones

- [ ] **Step 1: Escribir el test que falla**

Comprobaciones de esta tarea:
- `trayectoria/index.html` existe y contiene `I design and build the operating system of a business where none exists yet.`
- en `trayectoria/index.html`, `href="../style.css"`, `src="../main.js"` y `content="https://gonzalogiovannelli.github.io/og.png"`
- su `canonical` es `https://gonzalogiovannelli.github.io/trayectoria/`
- `servicios/` no existe
- `_config.yml` excluye `docs` y `tests`

- [ ] **Step 2: Correrlo y ver que falla.** `node tests/portada.test.js`, esperado: FALLA en `trayectoria/index.html existe`
- [ ] **Step 3: Copiar `index.html` a `trayectoria/index.html`** y cambiar `style.css`, `main.js` y el `canonical`/`og:url` a sus rutas nuevas. Borrar `servicios/`. Agregar `docs` y `tests` a `exclude` en `_config.yml`
- [ ] **Step 4: Correr el test, esperado PASA**, y abrir `http://127.0.0.1:8765/trayectoria/` para ver que el estilo carga

### Task 2: marca.css y la portada en español

**Files:**
- Create: `marca.css`
- Modify: `index.html` (se reemplaza entero por la portada de servicios)
- Test: `tests/portada.test.js`

**Interfaces:**
- Consumes: la página movida en la tarea 1
- Produces: las clases de `marca.css` que reutiliza la tarea 3, con estos nombres: `.barra`, `.hero`, `.boton-wa`, `.sintomas`, `.casos`, `.caso`, `.antes`, `.despues`, `.pasos`, `.saber`, `.cierre`, `.firma`, `.wa-fijo`, `.senal-ok`

- [ ] **Step 1: Agregar al test las comprobaciones de la portada**
- `index.html` tiene `lang="es"` y contiene, literal, cada frase de la sección "Español" de `el artefacto de salida` (título, línea debajo, las cuatro casillas, los tres casos, los tres pasos, la línea de gestión, los cuatro puntos de "Lo que conviene saber", el cierre)
- tiene 4 enlaces que empiezan por `https://wa.me/5492235828877?text=Hola%20Gonzalo%2C%20vi%20tu%20p%C3%A1gina.` (tres más el fijo)
- enlaza `marca.css` y no enlaza `style.css` ni `main.js`
- `hreflang="en"` apunta a `https://gonzalogiovannelli.github.io/services/`
- el enlace "Sobre mí" apunta a `trayectoria/`
- ningún término vetado

- [ ] **Step 2: Correrlo, esperado FALLA** en la primera frase de la portada
- [ ] **Step 3: Escribir `marca.css`** con los tokens de la paleta como variables en `:root` y las clases de la interfaz de arriba, siguiendo la maqueta `identidad.html` del consejo (bloque petróleo arriba a todo el ancho, casillas con borde petróleo, casos en superficie con el "después" en tinte, pasos numerados, cierre con la foto en círculo de 56px). `.wa-fijo` es `position: fixed; bottom: 0` y solo se muestra con `max-width: 720px`; el `body` lleva `padding-bottom` del mismo alto en esa medida
- [ ] **Step 4: Escribir `index.html`** con los textos literales y el orden de `el artefacto de salida`. El paso 3 de "Cómo trabajo" lleva `.senal-ok` (punto verde) antes de "Si algo falla, te aviso". La foto es `foto.jpg`; mientras no exista, `.firma` muestra las iniciales `GG` sobre petróleo
- [ ] **Step 5: Correr el test, esperado PASA**, y revisar en el navegador a 360px y a 1280px de ancho

### Task 3: /services en inglés

**Files:**
- Create: `services/index.html` (se reemplaza el del primer intento)
- Test: `tests/portada.test.js`

**Interfaces:**
- Consumes: las clases de `marca.css` de la tarea 2, con `href="../marca.css"`

- [ ] **Step 1: Agregar al test:** `lang="en"`, cada frase de la sección "English" de `el artefacto de salida`, 4 enlaces que empiezan por `https://wa.me/5492235828877?text=Hi%20Gonzalo%2C%20I%20saw%20your%20page.`, `hreflang="es"` apuntando a `https://gonzalogiovannelli.github.io/`, "About me" apuntando a `../trayectoria/`, ningún término vetado
- [ ] **Step 2: Correrlo, esperado FALLA**
- [ ] **Step 3: Escribir `services/index.html`**, con la misma estructura que la portada
- [ ] **Step 4: Correr el test, esperado PASA**, y revisar a 360px y a 1280px

### Task 4: La imagen de vista previa

**Files:**
- Create: `og-servicios.png` (1200×630)
- Create: `tests/og.py` (genera la imagen; no se publica)
- Modify: `index.html`, `services/index.html` (etiquetas `og:` y `twitter:`)

- [ ] **Step 1: Agregar al test:** las dos páginas declaran `og:image` = `https://gonzalogiovannelli.github.io/og-servicios.png`, con `og:image:width` 1200 y `og:image:height` 630, y el archivo existe
- [ ] **Step 2: Correrlo, esperado FALLA**
- [ ] **Step 3: `tests/og.py`** dibuja con Pillow: fondo petróleo, el título de la portada en blanco en Figtree 800 (el `.ttf` se baja de Google Fonts a la carpeta temporal, no al repo), y una etiqueta amarilla con `Gonzalo Giovannelli` en tinta. Correrlo con `python -I tests/og.py`
- [ ] **Step 4: Correr el test, esperado PASA**, y mirar la imagen

### Task 5: Revisión final, sin commit

- [ ] **Step 1:** `node tests/portada.test.js` pasa entero
- [ ] **Step 2:** el test de términos vetados por huella pasa en todo el repo
- [ ] **Step 3:** capturas a 360px y a 1280px de la portada, de `/services` y de `/trayectoria`, para mostrárselas a Gonzalo
- [ ] **Step 4:** mostrarle el `git status` del repo de la web y **esperar su OK** antes de commitear o publicar
