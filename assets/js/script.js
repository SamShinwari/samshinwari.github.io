/**
 * Sami Uddin Shinwari — Portfolio Website Interactivity
 * Theme toggle, scrollspy, dynamic filters, copy interactions, and toast notices.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DOM Elements
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const yearElement = document.getElementById('year');
  const toast = document.getElementById('toast');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailBtn2 = document.getElementById('copyEmailBtn2');
  const toggleBibtexBtn = document.getElementById('toggleBibtexBtn');
  const copyBibtexBtn = document.getElementById('copyBibtexBtn');
  const bibtexSnippet = document.getElementById('bibtexSnippet');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  // 2. Dynamic Year
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 3. Mobile Navigation Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Dark Mode & Theme Persistence
  const getPreferredTheme = () => {
    const stored = localStorage.getItem('samshinwari-theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      if (themeToggle) {
        themeToggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
      }
    } else {
      document.body.classList.remove('dark-mode');
      if (themeToggle) {
        themeToggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
    localStorage.setItem('samshinwari-theme', theme);
  };

  // Initialize theme
  setTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark-mode');
      setTheme(isDark ? 'light' : 'dark');
    });
  }

  // 5. Toast Notification Helper
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  };

  // 6. Copy Email to Clipboard
  const copyEmailHandler = () => {
    const email = 'samu.shinwari@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast('✓ Email copied to clipboard: ' + email);
    }).catch(() => {
      showToast('Email: ' + email);
    });
  };

  if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmailHandler);
  if (copyEmailBtn2) copyEmailBtn2.addEventListener('click', copyEmailHandler);

  // 7. Toggle & Copy BibTeX Citation
  if (toggleBibtexBtn && bibtexSnippet) {
    toggleBibtexBtn.addEventListener('click', () => {
      bibtexSnippet.classList.toggle('show');
      const isShowing = bibtexSnippet.classList.contains('show');
      toggleBibtexBtn.textContent = isShowing ? 'Hide Citation ▴' : 'Cite Publication (BibTeX) ▾';
    });
  }

  if (copyBibtexBtn) {
    copyBibtexBtn.addEventListener('click', () => {
      const bibtexCode = `@inproceedings{shinwari2025transformer,
  author    = {Shinwari, Sami Uddin and Khan, Omar Usman},
  title     = {Transformer-Based Title Generation for Pashto Texts Using Topic Modeling Techniques},
  booktitle = {Proceedings of the 20th IEEE International Conference on Emerging Technologies (ICET)},
  year      = {2025},
  doi       = {10.1109/ICET66147.2025.11321440},
  publisher = {IEEE}
}`;
      navigator.clipboard.writeText(bibtexCode).then(() => {
        showToast('✓ BibTeX citation copied to clipboard!');
      }).catch(() => {
        showToast('Citation copied!');
      });
    });
  }

  // 8. Certification Filtering
  if (filterBtns.length > 0 && certCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        certCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 9. ScrollSpy for Navigation Links
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 110;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
});
