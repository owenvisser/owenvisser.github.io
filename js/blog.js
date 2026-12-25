// Use embedded HTML on local files; load the original post files on GitHub Pages.
const links = [...document.querySelectorAll('.post-link')];
const article = document.getElementById('post');
let requestId = 0;
async function loadPost() {
  const id = ++requestId;
  const selected = links.find(link => link.hash === location.hash) || links[0];
  links.forEach(link => link.removeAttribute('aria-current'));
  selected.setAttribute('aria-current', 'page');
  document.title = selected.querySelector('strong').textContent + ' | Owen Visser';
  try {
    if (location.protocol === 'file:') {
      const template = document.getElementById('post-' + selected.hash.slice(1));
      if (!template) throw new Error('Run python build_blog.py to refresh the local blog.');
      article.replaceChildren(template.content.cloneNode(true));
    } else {
      const response = await fetch(selected.dataset.file);
      if (!response.ok) throw new Error('Post unavailable.');
      const html = await response.text();
      if (id !== requestId) return;
      article.innerHTML = html;
    }
    window.scrollTo(0, 0);
  } catch (error) {
    if (id === requestId) article.textContent = error.message;
  }
}
window.addEventListener('hashchange', loadPost);
loadPost();
