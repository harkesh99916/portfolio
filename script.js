// Smooth scroll to specific section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Add hover animation class on load for links
const heroLinks = document.querySelectorAll('.hero-link');
heroLinks.forEach(link => {
  link.addEventListener('mouseover', () => {
    link.classList.add('hover-active');
  });
  link.addEventListener('mouseout', () => {
    link.classList.remove('hover-active');
  });
});

// Optional future feature: sticky header shadow
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;

  if (window.scrollY > 50) {
    nav.classList.add('shadow');
  } else {
    nav.classList.remove('shadow');
  }
});
