/* Motion, affiliate blocks. No dependencies. */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- offers ---- */
  var cfg = window.SITE_OFFERS;
  if (cfg && cfg.enabled) {
    var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    var slots = document.querySelectorAll('[data-offer]');
    for (var i = 0; i < slots.length; i++) {
      var key = slots[i].getAttribute('data-offer');
      var offer = cfg.offers && cfg.offers[key];
      if (!offer || !offer.url) { slots[i].parentNode.removeChild(slots[i]); continue; }
      var t = offer[lang] || offer.en, box = slots[i];
      box.innerHTML = '';
      var tag = document.createElement('span'); tag.className = 'otag'; tag.textContent = t.tag; box.appendChild(tag);
      var h = document.createElement('h3'); h.textContent = t.title; box.appendChild(h);
      var p = document.createElement('p'); p.textContent = t.body; box.appendChild(p);
      var a = document.createElement('a'); a.className = 'cta'; a.href = offer.url;
      a.rel = 'sponsored nofollow noopener'; a.target = '_blank'; a.textContent = t.cta; box.appendChild(a);
      var d = document.createElement('span'); d.className = 'disc';
      d.textContent = cfg.disclosure[lang] || cfg.disclosure.en; box.appendChild(d);
    }
  }

  if (reduced) { document.documentElement.classList.add('ready'); return; }

  /* ---- hero assembly, once ---- */
  requestAnimationFrame(function () {
    document.documentElement.classList.add('ready');
  });

  /* ---- reveal on scroll ---- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { entries[i].target.classList.add('in'); io.unobserve(entries[i].target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  } else {
    for (var k = 0; k < items.length; k++) items[k].classList.add('in');
  }

  /* ---- slow parallax on the watermark, transform only ---- */
  var mark = document.querySelector('.hero-mark');
  if (mark) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        if (y < 900) mark.style.transform = 'translate3d(0,' + (y * 0.12).toFixed(1) + 'px,0)';
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
