/* ==========================================================================
   Testnova FxCopy — Site JS (vanilla ES6)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* AOS init */
  if (window.AOS) {
    AOS.init({ duration: 700, once: true, offset: 80, easing: 'ease-out-cubic' });
  }

  /* Mark active nav link based on current file */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* Collapse mobile nav on link click */
  const navCollapse = document.getElementById('mainNav');
  if (navCollapse) {
    navCollapse.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  /* Animated stat counters (IntersectionObserver) */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const runCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString() + suffix;
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }

  /* Back to top button */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 420);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* Contact form -> FormSubmit.co via fetch (no backend) */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const statusBox = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      /* Honeypot spam trap */
      const honeypot = contactForm.querySelector('input[name="_honey"]');
      if (honeypot && honeypot.value !== '') {
        return; /* silently drop likely bot submissions */
      }

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
      statusBox.className = '';
      statusBox.style.display = 'none';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          statusBox.textContent = "Thank you! Your message has been sent. Our team will get back to you within 1 business day.";
          statusBox.className = 'status-success';
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        statusBox.textContent = "Something went wrong sending your message. Please try again, or reach us directly via WhatsApp / email below.";
        statusBox.className = 'status-error';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* Newsletter form (front-end only demo) */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = newsletterForm.querySelector('.newsletter-msg');
      if (msg) {
        msg.textContent = "You're subscribed! Watch your inbox for market insights and copy-trading tips.";
        msg.style.display = 'block';
      }
      newsletterForm.reset();
    });
  }

  /* Current year in footer */
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

});
