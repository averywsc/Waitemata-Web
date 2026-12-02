// Waitematā Web — Interactive UI helpers
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('contactEmail');
  const copyFeedback = document.getElementById('copyFeedback');

  if (copyBtn && emailText && copyFeedback) {
    copyBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = 'Email copied — ready to paste!';
      } catch {
        copyFeedback.textContent = 'Copy manually: ' + email;
      }
      setTimeout(() => {
        copyFeedback.textContent = '';
      }, 3500);
    });
  }
});
