// Capa de sensación: scroll suave con Lenis (solo con mouse o trackpad), conectado al
// reloj de GSAP para que el vuelo de los papeles siga el scroll sin saltos, y fundidos
// cortos al entrar cada sección. Con movimiento reducido o en pantallas táctiles no hace
// nada: el scroll nativo del celular ya es suave y forzarlo se siente pesado.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tactil = window.matchMedia('(pointer: coarse)').matches;
  if (reduce || !window.gsap) return;

  // Scroll suave
  if (window.Lenis && !tactil) {
    var lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    // Los enlaces internos (#contacto) también se deslizan
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var destino = document.querySelector(a.getAttribute('href'));
        if (destino) { e.preventDefault(); lenis.scrollTo(destino, { offset: -16 }); }
      });
    });
  }

  // Cada bloque entra con un fundido corto, una sola vez, apenas asoma por abajo (con
  // 88 % el celular mostraba el título y un hueco debajo hasta bajar más). El cierre queda fuera: es la
  // única acción, va al final y el disparador puede no alcanzarse nunca. Se ve siempre.
  if (window.ScrollTrigger) {
    gsap.utils.toArray('section.bloque:not(.cierre) .envoltura > *').forEach(function (el) {
      gsap.from(el, { autoAlpha: 0, y: 18, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 100%', once: true } });
    });
  }
})();
