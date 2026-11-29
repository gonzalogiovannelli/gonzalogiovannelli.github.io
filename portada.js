// La mesa se ordena: al bajar, cada papel del desorden vuela a su lugar en el tablero y se
// convierte en un recuadro. Ligado al scroll (sube y baja con el dedo), y nunca antes del
// primer scroll: clamp() evita que en pantallas altas la mesa cargue ya medio recogida.
// Cuando el tablero queda armado, llega un aviso y se corrige. Sin GSAP, con
// prefers-reduced-motion o si la página no tiene scroll: el desorden queda arriba y el
// tablero abajo, ya completo.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  var orden = document.querySelector('.orden'), panel = document.querySelector('.panel');
  var arts = document.querySelectorAll('.mesa .art');
  if (!orden || !panel || !arts.length) return;
  // Con el vuelo empezando en el scroll 0, una ventana más alta que la página nunca lo
  // completaría: ahí no se anima y el tablero se ve armado.
  if (ScrollTrigger.maxScroll(window) < 1) return;

  // Posición en la página sin contar transformaciones (offsetLeft/Top no las ven)
  var pos = function (el) {
    var x = 0, y = 0, n = el;
    while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
  };

  // Vuelta 20: el vuelo dura un tercio de pantalla de scroll (antes, hasta que el centro
  // del tablero llegaba al 62 %: unos 480 px en escritorio) y los papeles salen rápido,
  // para que al empezar a bajar ya se vean camino de su recuadro y no quietos en la mesa.
  var tl = gsap.timeline({
    scrollTrigger: { trigger: orden, start: 'clamp(top 90%)', end: function (self) { return self.start + Math.round(window.innerHeight * 0.8); }, scrub: 0.6, invalidateOnRefresh: true }
  });
  arts.forEach(function (a, i) {
    var w = panel.querySelector('[data-slot="' + a.dataset.w + '"]');
    var dentro = w.querySelector('.w-in');
    // Mientras espera su papel, el recuadro ya dice qué va ahí (su nombre); el fondo y el
    // contenido llegan cuando aterriza. Así nunca se ve una casilla vacía sin nombre.
    var cs = getComputedStyle(dentro), fondo = cs.backgroundColor, borde = cs.borderTopColor;
    var resto = Array.prototype.filter.call(dentro.children, function (c) { return !c.classList.contains('w-et'); });
    gsap.set(dentro, { transition: 'none', backgroundColor: 'rgba(255,255,255,0)', borderColor: 'rgba(255,255,255,0)' });
    gsap.set(resto, { autoAlpha: 0 });
    var t = i * 0.09;
    // Vuelta 88: el recuadro se marca (filete y nombre en petróleo, fondo tinte) en cuanto
    // su papel despega, y vuelve a su color al aterrizar. Antes los seis esperaban iguales,
    // con borde punteado, y el vuelo se leía como una pila que cae, no como papeles que van
    // cada uno a su sitio.
    var et = dentro.querySelector('.w-et'), etColor = getComputedStyle(et).color;
    tl.to(dentro, { backgroundColor: '#E2EFED', borderColor: '#0E5C63', duration: 0.18 }, t)
      .to(et, { color: '#0E5C63', duration: 0.18 }, t)
      .to(et, { color: etColor, duration: 0.2 }, t + 0.85);
    // Vuelta 33: en línea recta los papeles cruzaban en diagonal la columna del texto
    // (el Excel caía sobre "Soy Gonzalo"). Ahora primero bajan por su carril, el de la
    // mesa, y se desvían de lado recién al acercarse a su recuadro: la vertical sale
    // rápido y la horizontal llega tarde.
    tl.to(a, {
      y: function () { return pos(w).y - pos(a).y; },
      scale: function () { return Math.min(1, w.offsetWidth / a.offsetWidth); },
      rotation: 0, ease: 'power2.out', duration: 1
    }, t)
      .to(a, { x: function () { return pos(w).x - pos(a).x; }, ease: 'power3.in', duration: 1 }, t)
      .to(a, { autoAlpha: 0, duration: 0.2 }, t + 0.85)
      .to(dentro, { backgroundColor: fondo, borderColor: borde, duration: 0.2 }, t + 0.85)
      .to(resto, { autoAlpha: 1, duration: 0.2 }, t + 0.85);
  });
  // Vuelta 27: el último papel se fundía justo al final del recorrido, y en escritorio el
  // tablero ya se ve entero unos 50 px antes: quedaban fantasmas encima. Un tramo quieto al
  // final hace que todo aterrice en el primer 80 % del recorrido y el tablero se vea limpio.
  // Vuelta 63: "Funcionando" se enciende cuando aterriza el último papel, no antes; hasta
  // entonces el tablero dice "Ordenando…". Ligado al scroll: si se sube, vuelve a ordenarse.
  var estadoP = panel.querySelector('.estado'), armando = panel.querySelector('.armando');
  if (estadoP && armando) {
    gsap.set(estadoP, { autoAlpha: 0 });
    gsap.set(armando, { autoAlpha: 1 });
    var llega = (arts.length - 1) * 0.09 + 1.05;
    tl.to(armando, { autoAlpha: 0, duration: 0.1 }, llega)
      .to(estadoP, { autoAlpha: 1, duration: 0.15 }, llega + 0.05);
  }
  // (posición fija: el tramo quieto no se corre por el cambio de estado de arriba)
  tl.to({}, { duration: 0.4 }, (arts.length - 1) * 0.09 + 1.05);

  // El aviso queda a la vista (Facturas: falta 1): al armarse el tablero, ese recuadro
  // se sacude una vez para que se note que el sistema avisa y el dueño decide.
  var facturas = panel.querySelector('[data-slot="facturas"]');
  var alerta = gsap.timeline({ paused: true });
  alerta.to({}, { duration: 0.6 }).to(facturas, { x: 3, duration: 0.07, yoyo: true, repeat: 5 });
  ScrollTrigger.create({ trigger: panel, start: 'center 62%', once: true, onEnter: function () { alerta.play(); } });
})();
