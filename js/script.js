document.addEventListener('DOMContentLoaded', function () {

  function safe(fn) {
    try { fn(); } catch (e) { /* isola falhas para não travar os demais blocos */ }
  }

  /* ===== SCROLL REVEAL (prioridade: garante que o conteúdo apareça) ===== */
  safe(function () {
    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in-view'); });
    }
  });

  /* ===== HEADER: sombra/fundo ao rolar ===== */
  safe(function () {
    var header = document.getElementById('header');
    function updateHeader() {
      if (window.scrollY > 40) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  });

  /* ===== MENU MOBILE ===== */
  safe(function () {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('nav');

    function closeMenu() {
      hamburger.classList.remove('is-open');
      nav.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    }

    hamburger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      hamburger.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    });

    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  });

  /* ===== CONTADOR ANIMADO (hero stats) ===== */
  safe(function () {
    var counters = document.querySelectorAll('[data-count]');
    function animateCount(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var duration = 1400;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }

    if (counters.length && 'IntersectionObserver' in window) {
      var countObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });

      counters.forEach(function (el) { countObserver.observe(el); });
    }
  });

  /* ===== FAQ ACCORDION ===== */
  safe(function () {
    var faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
      var question = item.querySelector('.faq-item__question');
      var answer = item.querySelector('.faq-item__answer');

      question.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');

        faqItems.forEach(function (other) {
          other.classList.remove('is-open');
          other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-item__answer').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          question.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  });

  /* ===== WHATSAPP FLUTUANTE: balão no toque (mobile) ===== */
  safe(function () {
    var whatsappFloat = document.getElementById('whatsappFloat');
    var whatsappBtn = whatsappFloat.querySelector('.whatsapp-float__btn');
    var isTouch = window.matchMedia('(hover: none)').matches;

    if (isTouch) {
      whatsappBtn.addEventListener('click', function (e) {
        if (!whatsappFloat.classList.contains('is-active')) {
          e.preventDefault();
          whatsappFloat.classList.add('is-active');
          setTimeout(function () { whatsappFloat.classList.remove('is-active'); }, 3500);
        }
      });
    }
  });

  /* ===== ANO ATUAL NO FOOTER ===== */
  safe(function () {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

});
