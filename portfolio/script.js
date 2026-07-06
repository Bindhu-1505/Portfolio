// ============================================================
// HIMA BINDHU — PORTFOLIO INTERACTIONS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Typing effect in hero terminal ---------- */
  const typeTarget = document.querySelector('.type-target');
  if (typeTarget && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fullText = typeTarget.textContent.trim();
    typeTarget.textContent = '';
    let i = 0;
    const type = () => {
      if (i <= fullText.length) {
        typeTarget.textContent = fullText.slice(0, i);
        i++;
        setTimeout(type, 45);
      }
    };
    type();
  }

  /* ---------- 2. Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- 4. Active nav tab on scroll ---------- */
  const tabs = document.querySelectorAll('.nav-tab');
  const sections = Array.from(tabs).map((tab) => document.querySelector(tab.getAttribute('href')));

  const setActive = () => {
    let currentIndex = 0;
    sections.forEach((sec, idx) => {
      if (sec && sec.getBoundingClientRect().top <= 120) currentIndex = idx;
    });
    tabs.forEach((tab, idx) => tab.classList.toggle('is-active', idx === currentIndex));
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });

  /* ---------- 5. Contact form submission (Formspree) ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const sendBtn = document.getElementById('send-btn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const action = form.getAttribute('action') || '';
      const mailFallback = () => {
        const name = form.name.value;
        const email = form.email.value;
        const message = form.message.value;
        const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
        window.location.href = `mailto:bindhuh482@gmail.com?subject=New message from portfolio&body=${body}`;
      };

      // If the Formspree endpoint hasn't been configured yet, go straight to mailto.
      if (action.includes('YOUR_FORM_ID')) {
        status.textContent = 'Contact form not fully configured yet — opening your email client instead...';
        status.className = 'form-status err';
        setTimeout(mailFallback, 900);
        return;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = './sending...';
      status.textContent = '';
      status.className = 'form-status';

      try {
        const res = await fetch(action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        });

        if (res.ok) {
          status.textContent = '✓ message sent — thank you! I will get back to you soon.';
          status.className = 'form-status ok';
          form.reset();
        } else {
          throw new Error('Request failed');
        }
      } catch (err) {
        status.textContent = 'Something went wrong — opening your email client as a fallback...';
        status.className = 'form-status err';
        setTimeout(mailFallback, 900);
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = './send_message.sh';
      }
    });
  }

});
