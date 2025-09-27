// Navegação suave e toggle menu
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-links a');
  const nav = document.querySelector('.nav-links');
  const toggle = document.querySelector('.menu-toggle');

  // Scroll suave
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
      nav.classList.remove('show');
    });
  });

  // Toggle menu mobile
  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
});
