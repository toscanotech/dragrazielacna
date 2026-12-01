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
const ready = get('ready');
get('contact').onclick = () => dialog.showModal();
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog && !event.target.closest('form')) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
async function copyMessage() {
  try {
    await navigator.clipboard.writeText(get('msg').value);
    get('status').textContent = 'Mensagem copiada. Abra o Direct, cole o texto e envie.';
  } catch {
    get('msg').focus();
    get('msg').select();
    get('status').textContent = 'Selecione e copie o texto acima. Depois, cole e envie no Direct.';
  }
}
form.onsubmit = event => {
  event.preventDefault();
  const name = form.elements.nome.value.trim();
  if (!name) { form.elements.nome.value = ''; form.reportValidity(); return; }
  const note = form.elements.obs.value.trim();
  get('msg').value = 'Olá, Dra. Graziela! Meu nome é ' + name + '. Gostaria de informações sobre ' + form.elements.servico.value.toLowerCase() + '.' + (note ? '\n' + note : '');
  form.hidden = true;
  ready.hidden = false;
  get('copy').focus();
  copyMessage();
};
get('copy').onclick = copyMessage;
get('back').onclick = () => { ready.hidden = true; form.hidden = false; form.elements.nome.focus(); };
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('article,.about img,.social img').forEach(el => observer.observe(el));
}
