// Comprueba la portada de servicios, /services y /trayectoria. Sin dependencias.
// Uso: node tests/portada.test.js  (sale con 1 si algo falla)
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const existe = (f) => fs.existsSync(path.join(raiz, f));

let fallos = 0;
function comprobar(nombre, ok) {
  console.log((ok ? 'ok    ' : 'FALLA ') + nombre);
  if (!ok) fallos++;
}

// Task 1: la página actual movida a /trayectoria
comprobar('trayectoria/index.html existe', existe('trayectoria/index.html'));
if (existe('trayectoria/index.html')) {
  const t = leer('trayectoria/index.html');
  comprobar('trayectoria conserva su tesis', t.includes('I design and build the operating system of a business where none exists yet.'));
  comprobar('trayectoria enlaza ../style.css', t.includes('href="../style.css"'));
  comprobar('trayectoria carga ../main.js', t.includes('src="../main.js"'));
  comprobar('trayectoria mantiene og.png', t.includes('content="https://gonzalogiovannelli.github.io/og.png"'));
  comprobar('trayectoria tiene su canonical', t.includes('<link rel="canonical" href="https://gonzalogiovannelli.github.io/trayectoria/">'));
}
comprobar('servicios/ no existe', !existe('servicios'));
const config = leer('_config.yml');
comprobar('_config.yml excluye docs', /^\s*-\s*docs\s*$/m.test(config));
comprobar('_config.yml excluye tests', /^\s*-\s*tests\s*$/m.test(config));

// Task 2: la portada en español
// Los términos vetados van como huella (sha256, 16 caracteres) y no en claro: el repo es público.
const crypto = require('crypto');
const HUELLAS = new Set(['b39e324fc1314ac1', '169b04debc38d640', 'ab1cb712f2dca756', '40deefd6c03f312e']);
const huella = (w) => crypto.createHash('sha256').update(w).digest('hex').slice(0, 16);
const tieneVetado = (txt) => (txt.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().match(/[a-z0-9&]+/g) || []).some((w) => HUELLAS.has(huella(w)));
const VETADOS = { test: tieneVetado };
const ES = [
  'Tu negocio, en orden.',
  'Cargar datos, pasarlos de un programa a otro, armar los mismos informes: se puede hacer solo, en los programas que ya usas.',
  'Te respondo el mismo día. <strong>Preguntar no te compromete.</strong>',
  'Soy Gonzalo, ingeniero industrial.',
  'Ver tres casos reales',
  'Tú sigues al mando',
  '¿Te suena?',
  'cuando los números ya no coinciden',
  'Tres negocios reales',
  'Qué se repetía en cada uno, y cómo funciona hoy.',
  'Desarrolladora inmobiliaria · 5 proyectos',
  'Un Excel por proyecto, y semanas para conciliar los números.',
  'Los números se concilian solos, al momento, en un tablero online.</b> Cada mes, el informe en PDF se envía solo.',
  'Restaurante con vinería',
  'Ventas, compras, caja y stock de vino: <b>cada cosa por su lado, y parte sin anotar.',
  'Todo en un solo lugar.</b> Las ventas entran solas y un tablero muestra el negocio.',
  'Equipo de ventas · Captación de inversores',
  'Mandar correos, leer respuestas y anotarlo todo:</b> les habría llevado unas 4 horas por día a cada persona del equipo.',
  'Corre solo cada día hábil.',
  'Las pantallas son ejemplos: los nombres y los números no son de los clientes.',
  'Cómo trabajo',
  'Antes de empezar',
  'El montaje no se cobra.',
  'Te digo la cuota mensual antes de empezar: tiene que salirte menos de lo que hoy te cuesta.',
  'Siguiente paso',
  'Cuéntame qué te lleva demasiado tiempo',
  'Escríbeme por WhatsApp',
  'Ver mi LinkedIn',
  'gonzalogiovannelli@gmail.com',
];
const WA_ES = 'https://wa.me/5492235828877?text=Hola%20Gonzalo%2C%20vi%20tu%20p%C3%A1gina.%20En%20mi%20negocio%20me%20lleva%20demasiado%20tiempo%3A%20';
const contar = (txt, sub) => txt.split(sub).length - 1;
function paginaServicios(archivo, lang, frases, wa, otroIdioma, sobreMi, css) {
  comprobar(`${archivo} existe`, existe(archivo));
  if (!existe(archivo)) return;
  const h = leer(archivo);
  comprobar(`${archivo}: lang="${lang}"`, h.includes(`<html lang="${lang}">`));
  // Sin distinguir mayúsculas: en la página la frase arranca después de la etiqueta Antes/Después
  const hl = h.toLowerCase();
  frases.forEach((f) => comprobar(`${archivo}: "${f.slice(0, 50)}"`, hl.includes(f.toLowerCase())));
  comprobar(`${archivo}: 4 botones de WhatsApp con el texto exacto`, contar(h, `href="${wa}"`) === 4);
  comprobar(`${archivo}: enlaza ${css}`, h.includes(`href="${css}"`));
  comprobar(`${archivo}: no usa style.css ni main.js`, !/style\.css|main\.js/.test(h));
  comprobar(`${archivo}: hreflang al otro idioma`, h.includes(otroIdioma));
  // /trayectoria es para empleadores: se llega por LinkedIn o el CV, no desde la página de servicios (Gonzalo, 2026-11-29)
  comprobar(`${archivo}: sin enlace a /trayectoria`, !h.includes(sobreMi.split('"')[1]));
  comprobar(`${archivo}: LinkedIn`, h.includes('href="https://www.linkedin.com/in/gonzalo-omar-giovannelli"'));
  comprobar(`${archivo}: señal verde`, h.includes('class="senal-ok"'));
  comprobar(`${archivo}: sin términos vetados`, !VETADOS.test(h));
  comprobar(`${archivo}: sin rayas largas`, !/[—–]/.test(h));
}
paginaServicios('index.html', 'es', ES, WA_ES,
  '<link rel="alternate" hreflang="en" href="https://gonzalogiovannelli.github.io/services/">',
  'href="trayectoria/"', 'marca.css');
comprobar('marca.css existe', existe('marca.css'));
if (existe('marca.css')) {
  const c = leer('marca.css');
  ['#0E5C63', '#F2B33D', '#1A7A50', '#15262A', '#4E6267', '#F3F7F6', '#E2EFED'].forEach((x) =>
    comprobar(`marca.css: ${x}`, c.toUpperCase().includes(x)));
  comprobar('marca.css: Figtree', c.includes('Figtree'));
  comprobar('marca.css: botón fijo solo bajo 720px', /@media\s*\(max-width:\s*720px\)[\s\S]*\.wa-fijo/.test(c));
}

// Task 3: /services en inglés
const EN = [
  'Your business, in order.',
  'Data entry, copying figures from one app to another, the same reports over and over: all of it can run on its own, inside the tools you already use.',
  "I'll get back to you the same day. <strong>No strings attached.</strong>",
  "I'm Gonzalo, an industrial engineer.",
  'See three real examples',
  'You stay in charge',
  'Sound familiar?',
  'once the numbers stop adding up',
  'Three real businesses',
  'The repetitive work in each one, and how it runs today.',
  'Real estate developer · 5 projects',
  'One spreadsheet per project, and weeks to reconcile the numbers.',
  "Figures reconcile as they're entered, in an online dashboard.</b> The monthly PDF report sends itself.",
  'Restaurant and wine shop',
  'Sales, purchases, cash and wine stock <b>all kept separately, and some of it never written down.',
  'Everything in one place.</b> Sales flow in automatically, and a dashboard shows how the business is doing.',
  'Sales team · Investor outreach',
  'Sending emails, reading replies and logging everything:</b> it would have taken each person on the team about 4 hours a day.',
  'It runs on its own every business day.',
  "The screens are illustrations; the names and numbers aren't real client data.",
  'How I work',
  'Before we start',
  'No setup fee.',
  "You'll know the monthly fee before we start, and it has to come in below what this costs you now.",
  'Next step',
  'Tell me what takes too much of your time',
  'Message me on WhatsApp',
  'View my LinkedIn',
  'gonzalogiovannelli@gmail.com',
];
const WA_EN = 'https://wa.me/5492235828877?text=Hi%20Gonzalo%2C%20I%20saw%20your%20website.%20In%20my%20business%2C%20this%20is%20taking%20up%20too%20much%20time%3A%20';
paginaServicios('services/index.html', 'en', EN, WA_EN,
  '<link rel="alternate" hreflang="es" href="https://gonzalogiovannelli.github.io/">',
  'href="../trayectoria/"', '../marca.css');

// Task 4: la imagen de vista previa
[['index.html', 'og-servicios.png'], ['services/index.html', 'og-services.png']].forEach(([f, img]) => {
  if (!existe(f)) return;
  const h = leer(f);
  comprobar(`${f}: og:image ${img}`, h.includes(`<meta property="og:image" content="https://gonzalogiovannelli.github.io/${img}">`));
  comprobar(`${f}: og:image 1200x630`, h.includes('<meta property="og:image:width" content="1200">') && h.includes('<meta property="og:image:height" content="630">'));
  comprobar(`${f}: twitter card grande`, h.includes('<meta name="twitter:card" content="summary_large_image">'));
});
['og-servicios.png', 'og-services.png'].forEach((img) => {
  comprobar(`${img} existe`, existe(img));
  if (!existe(img)) return;
  const b = fs.readFileSync(path.join(raiz, img));
  comprobar(`${img} mide 1200x630`, b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 630);
});

// Revisión final: ningún archivo del repo lleva los términos vetados en claro
function archivos(dir) {
  return fs.readdirSync(path.join(raiz, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) return ['.git', '.superpowers'].includes(e.name) ? [] : archivos(rel);
    return /\.(html|css|js|md|yml|json|txt)$/i.test(e.name) ? [rel] : [];
  });
}
const sucios = archivos('.').filter((f) => tieneVetado(leer(f)));
comprobar('ningún archivo del repo tiene términos vetados' + (sucios.length ? ': ' + sucios.join(', ') : ''), sucios.length === 0);
comprobar('ningún archivo nombra rutas del repo privado', archivos('.').every((f) => !leer(f).toLowerCase().includes('carrera' + '-profesional')));
// Revisión final: el foco se ve en las secciones claras
if (existe('marca.css')) {
  const c = leer('marca.css');
  comprobar('marca.css: foco en tinta por defecto', /:focus-visible\s*\{[^}]*var\(--tinta\)/.test(c));
  comprobar('marca.css: foco amarillo solo sobre petróleo', /\.(barra|hero)[^{]*:focus-visible[^{]*\{[^}]*var\(--amarillo\)/.test(c));
}

// La foto de LinkedIn en el cierre
comprobar('foto.jpg existe', existe('foto.jpg'));
[['index.html', 'foto.jpg'], ['services/index.html', '../foto.jpg']].forEach(([f, src]) => {
  if (!existe(f)) return;
  const h = leer(f);
  comprobar(`${f}: foto en el cierre`, h.includes(`<img src="${src}" alt="Gonzalo Giovannelli" width="56" height="56">`));
  comprobar(`${f}: sin el círculo de iniciales`, !h.includes('class="iniciales"'));
});

comprobar('anim.js existe', existe('anim.js'));
if (existe('anim.js')) {
  const a = leer('anim.js');
  comprobar('anim.js respeta prefers-reduced-motion', a.includes('prefers-reduced-motion'));
  comprobar('anim.js funciona sin GSAP (deja el estado final)', /window\.gsap/.test(a));
}

// Crítica de Impeccable (2026-11-29): el tablero con aviso y las casillas reales se comprueban en la portada nueva, más abajo
if (existe('anim.js')) {
  const a = leer('anim.js');
  // 3: sin bucles infinitos, y quietas fuera de pantalla
  comprobar('anim.js: sin bucles infinitos', !/repeat:\s*-1/.test(a));
  comprobar('anim.js: se pausa fuera de pantalla', a.includes('IntersectionObserver'));
  comprobar('anim.js: el aviso entra en la animación', a.includes('.aviso'));
  // 5: el botón fijo aparece cuando el de arriba ya no se ve
  comprobar('anim.js: controla el botón fijo', a.includes('.wa-fijo') && a.includes('oculto'));
}
if (existe('marca.css')) {
  const c = leer('marca.css');
  // 4: antes de que cargue el JS, los Excel ya están en su lugar final
  comprobar('marca.css: los 6 Excel tienen posición final sin JS', [1, 2, 3, 4, 5, 6].every((n) => c.includes(`.xl:nth-of-type(${n})`)));
  comprobar('marca.css: aviso oculto por defecto', /\.aviso\s*\{[^}]*opacity:\s*0/.test(c));
  comprobar('marca.css: botón fijo oculto con clase', c.includes('.wa-fijo.oculto'));
  // 6: el después de cada caso se distingue
  comprobar('marca.css: el después lleva borde verde', /\.despues\s*\{[^}]*border-left:[^;]*var\(--verde\)/.test(c));
  comprobar('marca.css: el antes no va en gris apagado', /\.antes\s*\{[^}]*color:\s*var\(--tinta\)/.test(c));
}

// La portada nueva (2026-11-29): el desorden que se ordena, elegida la versión 100 de la iteración
function portadaNueva(f, pre, titulo, og, aviso) {
  if (!existe(f)) return;
  const h = leer(f);
  comprobar(`${f}: título nuevo`, h.includes(`<title>${titulo} · Gonzalo Giovannelli</title>`));
  comprobar(`${f}: og:title nuevo`, h.includes(`<meta property="og:title" content="${og}">`));
  comprobar(`${f}: se indexa (sin noindex)`, !h.includes('noindex'));
  comprobar(`${f}: sin rutas de la copia de trabajo`, !h.includes('../../../') && !/propuesta\.(css|js)/.test(h));
  comprobar(`${f}: GoatCounter`, h.includes('data-goatcounter="https://gonzalogiovannelli.goatcounter.com/count"'));
  comprobar(`${f}: foto arriba`, /class="hero"[\s\S]*<img src="(?:\.\.\/)?foto\.jpg"/.test(h.split('<section class="orden">')[0]));
  comprobar(`${f}: LinkedIn solo en el pie`, contar(h, 'linkedin.com/in/') === 1);
  comprobar(`${f}: el tablero tiene su aviso`, /class="panel"[\s\S]*class="aviso"/.test(h) && h.includes(aviso));
  const sint = (h.match(/<ul class="sintomas">[\s\S]*?<\/ul>/) || [''])[0];
  comprobar(`${f}: 4 casillas reales en ¿Te suena?`, contar(sint, '<input type="checkbox"') === 4);
  ['caso-obras', 'caso-local', 'caso-correos'].forEach((id) =>
    comprobar(`${f}: dibujo ${id} dentro de su caso`, new RegExp(`<article class="caso">(?:(?!</article>)[\\s\\S])*id="${id}"`).test(h)));
  ['portada.css', 'sensacion.css', 'casos.css'].forEach((c) => comprobar(`${f}: enlaza ${c}`, h.includes(`<link rel="stylesheet" href="${pre}${c}">`)));
  ['<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>', '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>',
   '<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>',
   `<script src="${pre}anim.js"></script>`, `<script src="${pre}portada.js"></script>`, `<script src="${pre}casos.js"></script>`, `<script src="${pre}sensacion.js"></script>`]
    .forEach((x) => comprobar(`${f}: carga ${x.match(/src="([^"]+)"/)[1].split('/').pop()}`, h.includes(x)));
}
portadaNueva('index.html', '', 'Tu negocio, en orden', 'Tu negocio, en orden.', 'Aviso: falta un dato');
portadaNueva('services/index.html', '../', 'Your business, in order', 'Your business, in order.', 'Alert: missing data');
['portada.css', 'portada.js', 'casos.css', 'casos.js', 'sensacion.css', 'sensacion.js'].forEach((f) => comprobar(`${f} existe`, existe(f)));
['portada.js', 'casos.js', 'sensacion.js'].forEach((f) => {
  if (!existe(f)) return;
  const a = leer(f);
  comprobar(`${f}: respeta prefers-reduced-motion`, a.includes('prefers-reduced-motion'));
  comprobar(`${f}: sin bucles infinitos`, !/repeat:\s*-1/.test(a));
});
if (existe('casos.js')) comprobar('casos.js: se pausa fuera de pantalla', leer('casos.js').includes('IntersectionObserver'));

console.log(fallos ? `\n${fallos} comprobación(es) fallan` : '\nTodo en orden');
process.exit(fallos ? 1 : 0);
