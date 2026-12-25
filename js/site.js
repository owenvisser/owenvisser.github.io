// Highlight the current section as the reader scrolls.
const sectionLinks = [...document.querySelectorAll('.section-nav a')];
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
function updateContents() {
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 80) active = i;
  });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    active = sections.length - 1;
  }
  sectionLinks.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateContents, { passive: true });
window.addEventListener('resize', updateContents);
window.addEventListener('load', updateContents);
updateContents();
