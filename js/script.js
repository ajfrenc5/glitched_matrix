document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('primary-nav');
  if (!nav) return;

  const navLinks = nav.querySelectorAll('a[href^="#"]');
  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // 1. Smooth scrolling & active state on click
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();

        // Update active class immediately
        setActiveLink(link);

        // Smooth scroll to target (accounts for sticky header offset if needed)
        const headerOffset = 80; // Adjust to match your sticky header height
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Update URL hash without jumping
        history.pushState(null, '', targetId);
      }
    });
  });

  // 2. Highlight active nav link on scroll (Scrollspy)
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Triggers when section is near top-middle of viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeLink = nav.querySelector(`a[href="#${entry.target.id}"]`);
        if (activeLink) setActiveLink(activeLink);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Helper to toggle active state & accessibility attributes
  function setActiveLink(activeLink) {
    navLinks.forEach(link => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    });
    activeLink.classList.add('active');
    activeLink.setAttribute('aria-current', 'page');
  }
});