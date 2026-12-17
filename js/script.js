const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const siteNav = document.querySelector('[data-site-nav]');

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
};

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

if (menuToggle && siteNav && header) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
    header.classList.toggle('menu-open', !isOpen);
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}


// Close the mobile menu when a visitor chooses a link or presses Escape.
if (menuToggle && siteNav && header) {
  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      header.classList.remove('menu-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      header.classList.remove('menu-open');
    }
  });
}

// Add the app account deletion link beside the existing footer legal links.
(() => {
  document.querySelectorAll('footer.site-footer').forEach((footer) => {
    const termsLink = Array.from(footer.querySelectorAll('a[href]')).find((link) => {
      const href = link.getAttribute('href');
      return /(?:^|\/)terms(?:\.html)?(?:[?#].*)?$/i.test(href);
    });
    if (!termsLink || Array.from(footer.querySelectorAll('a[href]')).some((link) =>
      /(?:^|\/)app-delete-account(?:\.html)?(?:[?#].*)?$/i.test(link.getAttribute('href'))
    )) return;

    const deletionLink = document.createElement('a');
    deletionLink.href = 'https://pastpaths.net/app-delete-account.html';
    deletionLink.textContent = 'Delete App Account';
    termsLink.insertAdjacentElement('afterend', deletionLink);
  });
})();
