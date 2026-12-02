const get = id => document.getElementById(id);
const menu = get('menu');
const nav = get('nav');
function toggleMenu(open) {
  nav.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menu.onclick = () => toggleMenu(nav.hidden);
document.addEventListener('click', event => {
  if (!event.target.closest('.navigation') || event.target.closest('nav a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !nav.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => dialog.showModal());
});
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog && !event.target.closest('form')) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.nome.value.trim();
  if (!name) {
    form.elements.nome.value = '';
    form.reportValidity();
    return;
  }
  const service = form.elements.servico.value;
  const comment = form.elements.obs.value.trim();
  const message = [
    'Olá, Dra. Graziela! Meu nome é ' + name + '.',
    'Gostaria de informações sobre ' + service.toLowerCase() + '.',
    comment
  ].filter(Boolean).join('\n');
  const destination = new URL('https://wa.me/5511925973116');
  destination.searchParams.set('text', message);
  window.location.assign(destination.href);
});
if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  }));
  const revealElements = [
    '.intro > *', '.portrait', '.portrait-message',
    '.areas .eyebrow', '.areas h2', '.areas article',
    '.about img', '.about > div > *',
    '.booking .wrap > div > *', '.social img', '.social > div > *'
  ].join(', ');
  document.querySelectorAll(revealElements).forEach(element => observer.observe(element));
}
