// Las dos animaciones de la portada (los Excel que se ordenan en un tablero, y el correo
// que pasa de escribirse a mano a llenarse y salir solo) y el botón fijo del celular.
// Cada animación arranca cuando se ve, da dos vueltas y queda quieta en el "después";
// fuera de pantalla se pausa. Sin GSAP, o con prefers-reduced-motion, se queda en el
// estado final, que es también el que dibuja el CSS antes de que cargue esto.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anima = !!window.gsap && !reduce;
  var lang = document.documentElement.lang;
  var VUELTAS = 1; // repeticiones extra: 1 = se ve dos veces

  // Reproduce la animación solo mientras está en pantalla
  var cuandoSeVe = function (el, tl) {
    if (!('IntersectionObserver' in window)) { tl.play(); return; }
    new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) tl.play(); else tl.pause();
    }, { threshold: 0.35 }).observe(el);
  };

  // ---------- 1: los Excel ----------
  var e = document.getElementById('anim-excel');
  if (e && anima) {
    var xls = e.querySelectorAll('.xl');
    var lineas = e.querySelectorAll('.lineas path');
    var tablero = e.querySelector('.tablero');
    var barras = e.querySelectorAll('.barras i');
    var estado = e.querySelector('.estado'), aviso = e.querySelector('.aviso');
    var etA = e.querySelector('.antes-et'), etD = e.querySelector('.despues-et');
    var orden = [[5, 17], [5, 37], [5, 57], [5, 77], [24, 27], [24, 67]];
    var caos = [[8, 20], [40, 62], [66, 16], [22, 72], [52, 36], [80, 66]];
    var falla = 2; // el Excel al que le falta un dato

    var t1 = gsap.timeline({ paused: true, repeat: VUELTAS, repeatDelay: 0.6 });
    t1.set(xls, { left: function (i) { return caos[i][0] + '%'; }, top: function (i) { return caos[i][1] + '%'; }, rotation: function (i) { return [-14, 12, 8, -10, 16, -12][i]; } })
      .set(lineas, { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 0 })
      .set(tablero, { autoAlpha: 0, scale: 0.92 })
      .set(barras, { scaleY: 0 })
      .set(estado, { autoAlpha: 0 }).set(aviso, { autoAlpha: 0 })
      .set(etA, { autoAlpha: 1 }).set(etD, { autoAlpha: 0 })
      // Antes: dando vueltas por todas partes
      .to(xls, { duration: 1.1, left: function (i) { return caos[(i + 2) % 6][0] + '%'; }, top: function (i) { return caos[(i + 3) % 6][1] + '%'; }, rotation: function (i) { return [10, -12, 14, 8, -6, 12][i]; }, ease: 'sine.inOut' })
      .to(xls, { duration: 1.1, left: function (i) { return caos[(i + 4) % 6][0] + '%'; }, top: function (i) { return caos[(i + 1) % 6][1] + '%'; }, rotation: function (i) { return [-6, 8, -10, 12, 4, -8][i]; }, ease: 'sine.inOut' })
      // Se ordenan
      .to(etA, { autoAlpha: 0, duration: 0.3 }, '+=0.1')
      .to(xls, { duration: 0.9, left: function (i) { return orden[i][0] + '%'; }, top: function (i) { return orden[i][1] + '%'; }, rotation: 0, ease: 'power3.inOut', stagger: 0.06 }, '<')
      .to(etD, { autoAlpha: 1, duration: 0.3 })
      // Se conectan con el tablero
      .to(tablero, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, '<')
      .to(lineas, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out', stagger: 0.06 }, '<0.1')
      .to(barras, { scaleY: 1, duration: 0.6, ease: 'back.out(1.4)', stagger: 0.08 }, '-=0.3')
      .to(estado, { autoAlpha: 1, duration: 0.4 })
      // Tú sigues al mando: a un Excel le falta un dato y llega el aviso
      .to(xls[falla], { borderColor: '#F2B33D', boxShadow: '0 0 0 4px rgba(242, 179, 61, .35)', duration: 0.3 }, '+=0.9')
      .to(lineas[falla], { stroke: '#F2B33D', duration: 0.3 }, '<')
      .to(estado, { autoAlpha: 0, duration: 0.2 }, '<')
      .to(aviso, { autoAlpha: 1, duration: 0.25 })
      .to(xls[falla], { x: 3, duration: 0.07, yoyo: true, repeat: 3 }, '<')
      // Se corrige y vuelve a funcionar
      .to(xls[falla], { borderColor: '#2f7d4f', boxShadow: '0 2px 6px rgba(0, 0, 0, .08)', duration: 0.4 }, '+=1.4')
      .to(lineas[falla], { stroke: '#0E5C63', duration: 0.4 }, '<')
      .to(aviso, { autoAlpha: 0, duration: 0.2 }, '<')
      .to(estado, { autoAlpha: 1, duration: 0.3 })
      .to({}, { duration: 1.6 });
    cuandoSeVe(e, t1);
  }

  // ---------- 2: el correo ----------
  var c = document.getElementById('anim-correo');
  if (c) {
    var para = c.querySelector('.para span'), asunto = c.querySelector('.asunto span'), texto = c.querySelector('.texto');
    var enviar = c.querySelector('.enviar'), mano = c.querySelector('.mano');
    var sw = c.querySelector('.interruptor span'), swi = c.querySelector('.interruptor i'), swt = c.querySelector('.interruptor em');
    var contactos = c.querySelector('.contactos'), filas = c.querySelectorAll('.contactos p');
    var sobres = c.querySelectorAll('.sobre'), cuenta = c.querySelector('.enviados strong');
    var etA2 = c.querySelector('.antes-et'), etD2 = c.querySelector('.despues-et');
    var es = lang === 'es';
    var gente = es
      ? [['ana@ferreteriasur.com', 'Ana'], ['luis@estudiopaz.com', 'Luis'], ['marta@opticacentro.com', 'Marta']]
      : [['ana@southhardware.com', 'Ana'], ['luis@pazstudio.com', 'Luis'], ['marta@centeroptics.com', 'Marta']];
    var asu = function (n) { return es ? 'Tu presupuesto, ' + n : 'Your quote, ' + n; };
    var cue = function (n) { return es ? 'Hola ' + n + ', te paso el presupuesto que me pediste.' : 'Hi ' + n + ', here is the quote you asked for.'; };
    var llenar = function (i) { para.textContent = gente[i][0]; asunto.textContent = asu(gente[i][1]); texto.textContent = cue(gente[i][1]); };
    var vaciar = function () { para.textContent = ''; asunto.textContent = ''; texto.textContent = ''; };
    var auto = function (on) { sw.style.background = on ? 'var(--verde)' : 'var(--linea)'; swi.style.left = on ? '18px' : '3px'; swt.style.color = on ? 'var(--verde)' : 'var(--tenue)'; };

    var finalCorreo = function () {
      auto(true); llenar(2); cuenta.textContent = '4'; mano.style.opacity = 0;
      etA2.style.opacity = 0; etD2.style.opacity = 1; filas[2].style.background = 'var(--tinte)';
    };

    // Vuelta 9: el dibujo del caso queda quieto en el después (los correos ya salieron
    // solos). La animación arrancaba en un formulario vacío rotulado "Antes" y repetía el
    // antes que ya cuenta el papel rosa.
    var animaCorreo = false;
    if (!animaCorreo) finalCorreo();
    else {
      // Escribe un texto letra por letra en un elemento
      var tipear = function (el, txt, dur) {
        var o = { n: 0 };
        return gsap.to(o, { n: txt.length, duration: dur, ease: 'none', onUpdate: function () { el.textContent = txt.slice(0, Math.round(o.n)); } });
      };
      var vuela = function (s) {
        return gsap.timeline().set(s, { autoAlpha: 1, x: 0, y: 0 })
          .to(s, { x: '260%', y: '-160%', duration: 0.55, ease: 'power2.in' })
          .to(s, { autoAlpha: 0, duration: 0.15 });
      };
      var t2 = gsap.timeline({ paused: true, repeat: VUELTAS, repeatDelay: 0.6 });
      t2.call(function () { vaciar(); auto(false); cuenta.textContent = '0'; filas.forEach(function (f) { f.style.background = ''; }); })
        .set(contactos, { autoAlpha: 0 }).set(mano, { autoAlpha: 1, x: -40, y: 20 }).set(sobres, { autoAlpha: 0 })
        .set(etA2, { autoAlpha: 1 }).set(etD2, { autoAlpha: 0 })
        // Antes: se escribe a mano y se aprieta Enviar
        .add(tipear(para, gente[0][0], 1.2))
        .add(tipear(asunto, asu(gente[0][1]), 0.9), '+=0.15')
        .add(tipear(texto, cue(gente[0][1]), 1.6), '+=0.15')
        .to(mano, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' })
        .to(enviar, { scale: 0.88, duration: 0.1, yoyo: true, repeat: 1 })
        .to(mano, { y: -6, duration: 0.1, yoyo: true, repeat: 1 }, '<')
        .add(vuela(sobres[0]))
        .call(function () { cuenta.textContent = '1'; })
        .to({}, { duration: 0.5 })
        // Después: Automático, los datos llegan del Excel
        .to([mano, etA2], { autoAlpha: 0, duration: 0.3 })
        .call(function () { vaciar(); auto(true); })
        .to(etD2, { autoAlpha: 1, duration: 0.3 })
        .to(contactos, { autoAlpha: 1, duration: 0.4 }, '<');
      [0, 1, 2].forEach(function (i) {
        t2.call(function () { filas.forEach(function (f, j) { f.style.background = j === i ? 'var(--tinte)' : ''; }); })
          .call(function () { llenar(i); }, null, '+=0.35')
          .to(enviar, { scale: 0.88, background: '#1A7A50', duration: 0.1, yoyo: true, repeat: 1 }, '+=0.35')
          .add(vuela(sobres[i + 1]))
          .call(function () { cuenta.textContent = String(i + 2); });
      });
      t2.to({}, { duration: 2 });
      // Hasta que se vea, queda en el arranque (correo vacío)
      t2.progress(0.0001).pause();
      cuandoSeVe(c, t2);
    }
  }

  // ---------- 3: el botón fijo del celular ----------
  // Se esconde mientras el botón de arriba está a la vista, para no repetir dos amarillos.
  var fijo = document.querySelector('.wa-fijo'), arriba = document.querySelector('.hero .boton-wa');
  if (fijo && arriba) {
    // Vuelta 51: también se esconde mientras está en pantalla una sección que trae su propio
    // botón ("¿Te suena?" y el cierre). Ahí el fijo sobraba y, al entrar la sección, tapaba
    // y desvanecía su título justo encima de la banda.
    // Vuelta 71: la sección cuenta como "con botón" desde que asoma su borde de arriba hasta
    // que su propio botón sale por arriba, no hasta su último píxel. Antes, el resto de la
    // sección (la línea de garantía y el margen) seguía en pantalla al leer los casos y el
    // fijo quedaba oculto sin ningún otro botón a la vista.
    // Vuelta 96: la sección cuenta solo mientras su propio botón está en pantalla. Antes
    // contaba desde que asomaba su borde de arriba, y como "¿Te suena?" asoma justo bajo el
    // tablero, el fijo quedaba oculto en el momento de más intención sin ningún botón a mano.
    var conBoton = document.querySelectorAll('.suena, .cierre');
    var enPantalla = function (el) {
      var b = el.querySelector('.boton-wa'), r = (b || el).getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    var revisar = function () {
      var ocultar = arriba.getBoundingClientRect().bottom > 0;
      for (var i = 0; !ocultar && i < conBoton.length; i++) ocultar = enPantalla(conBoton[i]);
      fijo.classList.toggle('oculto', ocultar);
    };
    // La primera vez sin deslizarse, para que no se vea salir al cargar
    fijo.style.transition = 'none';
    revisar();
    void fijo.offsetHeight;
    fijo.style.transition = '';
    window.addEventListener('scroll', revisar, { passive: true });
    window.addEventListener('resize', revisar);
  }
})();
