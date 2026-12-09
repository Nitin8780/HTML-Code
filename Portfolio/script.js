// Portfolio scripts – Nitin Vishwakarma

// 1. Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Highlight the nav link of the section you are viewing
const links = document.querySelectorAll('.nav a.l');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => s && observer.observe(s));
