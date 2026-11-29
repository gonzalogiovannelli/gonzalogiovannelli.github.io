// Los dibujos de los casos se mueven: cada uno cuenta su "después" en unos segundos.
// El HTML ya trae el estado final; aquí se vuelve al principio y se anima cuando el caso
// entra en pantalla (y se pausa si sale). Se ve dos veces y queda quieto en el final.
// Sin GSAP o con movimiento reducido no hace nada: se ve el final quieto.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || reduce) return;
  var es = document.documentElement.lang === 'es';
  var tx = es
    ? { ok: 'Conciliado', armando: 'Conciliando…', espera: 'Por enviar', enviado: 'Enviado', respondio: 'Respondió' }
    : { ok: 'Reconciled', armando: 'Reconciling…', espera: 'To send', enviado: 'Sent', respondio: 'Replied' };

  var fmt = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, es ? '.' : ','); };
  var contar = function (tl, el, de, a, dur, pos) {
    var o = { v: de };
    tl.fromTo(o, { v: de }, { v: a, duration: dur, ease: 'power1.out', onUpdate: function () { el.textContent = fmt(o.v); } }, pos);
  };
  var alVer = function (el, tl) {
    if (!('IntersectionObserver' in window)) { tl.play(); return; }
    new IntersectionObserver(function (en) { if (en[0].isIntersecting) tl.play(); else tl.pause(); }, { threshold: 0.45 }).observe(el);
  };
  var nueva = function () { return gsap.timeline({ paused: true, repeat: 1, repeatDelay: 2.2 }); };

  // ---------- 1. Obras: entra un gasto y se concilia al momento ----------
  var o = document.getElementById('caso-obras');
  if (o) {
    var entra = o.querySelector('.vc-entra'), fila = o.querySelector('.ob-cambia');
    var num = fila.querySelector('.ob-num'), tick = fila.querySelector('.ok');
    var pill = o.querySelector('.vc-pill'), pillTxt = o.querySelector('.vc-pill-txt'), pdf = o.querySelector('.ob-pdf');
    var conciliado = function (si) { pill.classList.toggle('armando', !si); pillTxt.textContent = si ? tx.ok : tx.armando; };
    var inicio1 = function () { conciliado(true); fila.classList.remove('resalta'); num.textContent = fmt(31900); gsap.set(tick, { autoAlpha: 1, scale: 1 }); gsap.set([entra, pdf], { autoAlpha: 0, y: -8 }); };
    var t1 = nueva();
    t1.call(inicio1)
      .to(entra, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '+=0.5')
      .call(function () { fila.classList.add('resalta'); conciliado(false); }, null, '+=0.35')
      .to(tick, { autoAlpha: 0.15, duration: 0.2 }, '<');
    contar(t1, num, 31900, 29550, 0.7, '+=0.1');
    t1.call(function () { conciliado(true); })
      .fromTo(tick, { autoAlpha: 1, scale: 0.3 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, '<')
      .call(function () { fila.classList.remove('resalta'); }, null, '+=0.7')
      .to(pdf, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '+=0.2');
    inicio1();
    alVer(o, t1);
  }

  // ---------- 2. El local: una venta mueve todo en la misma pantalla ----------
  var l = document.getElementById('caso-local');
  if (l) {
    var entra2 = l.querySelector('.vc-entra');
    var ventas = l.querySelector('.lc-ventas'), caja = l.querySelector('.lc-caja'), stock = l.querySelector('.lc-stock');
    var nVentas = ventas.querySelector('.lc-num'), nCaja = caja.querySelector('.lc-num');
    var malbec = l.querySelector('.lc-malbec'), barra = malbec.querySelector('.barra-h i'), nMalbec = malbec.querySelector('b');
    var recs = [ventas, caja, stock];
    var inicio2 = function () { recs.forEach(function (r) { r.classList.remove('resalta'); }); nVentas.textContent = '47'; nCaja.textContent = fmt(412300); nMalbec.textContent = '18'; gsap.set(barra, { width: '72%' }); gsap.set(entra2, { autoAlpha: 0, x: -14 }); };
    var marca = function (r) { return function () { recs.forEach(function (x) { x.classList.toggle('resalta', x === r); }); }; };
    var t2 = nueva();
    t2.call(inicio2)
      .to(entra2, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power2.out' }, '+=0.5')
      .call(marca(ventas), null, '+=0.35')
      .call(function () { nVentas.textContent = '48'; }, null, '+=0.15')
      .call(marca(caja), null, '+=0.45');
    contar(t2, nCaja, 412300, 430800, 0.6, '+=0.05');
    t2.call(marca(stock), null, '+=0.25')
      .to(barra, { width: '68%', duration: 0.5, ease: 'power2.out' }, '+=0.1')
      .call(function () { nMalbec.textContent = '17'; }, null, '<')
      .call(marca(null), null, '+=0.8');
    inicio2();
    alVer(l, t2);
  }

  // ---------- 3. Contactos: salen los correos, llega una respuesta y se anota sola ----------
  var c = document.getElementById('caso-correos');
  if (c) {
    var filas = c.querySelectorAll('.ct tr:not(:first-child)');
    var ests = c.querySelectorAll('.est'), resp = c.querySelector('.ct-resp');
    var env = c.querySelector('.ct-env'), rta = c.querySelector('.ct-rta');
    var estado = function (i, cl, txt) { ests[i].className = 'est' + (cl ? ' ' + cl : ''); ests[i].textContent = txt; };
    var resalta = function (i) { filas.forEach(function (f, j) { f.classList.toggle('resalta', j === i); }); };
    var inicio3 = function () { for (var i = 0; i < ests.length; i++) estado(i, '', tx.espera); resalta(-1); env.textContent = '0'; rta.textContent = '0'; gsap.set(resp, { autoAlpha: 0, y: 8 }); };
    var t3 = nueva();
    t3.call(inicio3);
    [0, 1, 2, 3].forEach(function (i) {
      t3.call(function () { resalta(i); estado(i, 'enviado', tx.enviado); env.textContent = String(i + 1); }, null, i ? '+=0.45' : '+=0.6');
    });
    t3.call(function () { resalta(-1); }, null, '+=0.45')
      .to(resp, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '+=0.4')
      .call(function () { resalta(0); estado(0, 'ok', tx.respondio); rta.textContent = '1'; }, null, '+=0.6')
      .call(function () { resalta(-1); }, null, '+=0.9');
    inicio3();
    alVer(c, t3);
  }
})();
