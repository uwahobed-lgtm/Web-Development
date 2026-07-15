/* ==========================================================================
   Worknova Consults Ltd — Main JavaScript
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initLoader();
    initHeaderScroll();
    initActiveNavLink();
    initRevealOnScroll();
    initCounters();
    initBackToTop();
    initRipple();
    initPortfolioFilter();
    initFaqSearch();
    initContactForm();
    initNewsletterForm();
    initFooterYear();
    initSmoothAnchors();
  });

  /* Page loader */
  function initLoader() {
    var loader = document.querySelector('.page-loader');
    if (!loader) return;
    window.addEventListener('load', function () {
      setTimeout(function () { loader.classList.add('loaded'); }, 250);
    });
  }

  /* Sticky header: transparent -> white on scroll */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function toggle() {
      if (window.scrollY > 60) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  /* Highlight current page in nav */
  function initActiveNavLink() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      var hrefFile = href.split('/').pop().split('#')[0].split('?')[0];
      if (hrefFile === path || (path === '' && hrefFile === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* Scroll reveal using IntersectionObserver */
  function initRevealOnScroll() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('animate'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* Animated counters */
  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;
    var started = new WeakSet();

    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-counter'));
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 1800;
      var start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = Math.floor(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !started.has(entry.target)) {
          started.add(entry.target);
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { observer.observe(el); });
  }

  /* Back to top button */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) btn.classList.add('show');
      else btn.classList.remove('show');
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Button ripple effect */
  function initRipple() {
    document.querySelectorAll('.btn-ripple').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var rect = btn.getBoundingClientRect();
        var circle = document.createElement('span');
        var size = Math.max(rect.width, rect.height);
        circle.className = 'ripple-circle';
        circle.style.width = circle.style.height = size + 'px';
        circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
        circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(circle);
        setTimeout(function () { circle.remove(); }, 650);
      });
    });
  }

  /* Portfolio category filter */
  function initPortfolioFilter() {
    var filterButtons = document.querySelectorAll('.portfolio-filters button');
    var items = document.querySelectorAll('.portfolio-item');
    if (!filterButtons.length || !items.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        items.forEach(function (item) {
          var cats = (item.getAttribute('data-category') || '').split(' ');
          var show = filter === 'all' || cats.indexOf(filter) !== -1;
          item.style.display = show ? '' : 'none';
          if (show) {
            item.style.animation = 'none';
            void item.offsetWidth;
            item.style.animation = 'fadeInUp 0.6s ease both';
          }
        });
      });
    });
  }

  /* FAQ live search */
  function initFaqSearch() {
    var input = document.getElementById('faqSearchInput');
    if (!input) return;
    var items = document.querySelectorAll('.faq-accordion .accordion-item');
    var noResults = document.getElementById('faqNoResults');

    input.addEventListener('input', function () {
      var term = input.value.trim().toLowerCase();
      var visibleCount = 0;
      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var match = text.indexOf(term) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });
      if (noResults) noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    });
  }

  /* Contact form: client-side validation + AJAX submit to contact.php */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var successBox = document.getElementById('formSuccess');
    var errorBox = document.getElementById('formError');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (successBox) successBox.style.display = 'none';
      if (errorBox) errorBox.style.display = 'none';

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      // Honeypot check (client-side belt-and-braces; server also checks)
      var honeypot = form.querySelector('input[name="website"]');
      if (honeypot && honeypot.value !== '') {
        return; // silently drop suspected bot submissions
      }

      var originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
      }

      var formData = new FormData(form);

      fetch('contact.php', { method: 'POST', body: formData })
        .then(function (res) { return res.json().catch(function () { return { success: false, message: 'Unexpected server response.' }; }); })
        .then(function (data) {
          if (data.success) {
            if (successBox) successBox.style.display = 'block';
            form.reset();
            form.classList.remove('was-validated');
          } else {
            if (errorBox) {
              errorBox.textContent = data.message || 'Something went wrong. Please try again.';
              errorBox.style.display = 'block';
            }
          }
        })
        .catch(function () {
          if (errorBox) {
            errorBox.textContent = 'Unable to send message right now. Please email us directly at codedfx1@gmail.com.';
            errorBox.style.display = 'block';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        });
    });
  }

  /* Newsletter form (footer) */
  function initNewsletterForm() {
    document.querySelectorAll('.newsletter-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var note = form.parentElement.querySelector('.newsletter-note');
        if (input && input.value) {
          if (note) {
            note.textContent = 'Thanks for subscribing! Please check your inbox to confirm.';
            note.style.display = 'block';
          }
          input.value = '';
        }
      });
    });
  }

  /* Footer year */
  function initFooterYear() {
    document.querySelectorAll('.current-year').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* Smooth scroll for in-page anchors */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          var offset = 90;
          var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }
})();
