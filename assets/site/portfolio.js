'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.hidden = false;
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({preventScroll: true});
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const choices = document.querySelectorAll('[data-choice]');
const views = document.querySelectorAll('[data-view]');
const languages = document.querySelectorAll('[data-language]');
function refreshLinks() {
  const url = new URL(location.href);
  for (const link of languages) {
    link.href = (link.dataset.language === 'en' ? '/en/' : '/') + url.search + url.hash;
  }
}
function selectFocus(key) {
  for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.choice === key));
  for (const text of views) text.hidden = text.dataset.view !== key;
  refreshLinks();
}
function loadFocus() {
  selectFocus(new URL(location.href).searchParams.get('focus') === 'backend' ? 'backend' : 'architecture');
}
for (const button of choices) {
  button.addEventListener('click', () => {
    const next = new URL(location.href);
    next.searchParams.set('focus', button.dataset.choice);
    history.replaceState(null, '', next);
    selectFocus(button.dataset.choice);
  });
}
loadFocus();
document.querySelector('.switch').hidden = false;
window.addEventListener('hashchange', refreshLinks);
window.addEventListener('popstate', loadFocus);

const copyButton = document.querySelector('#copy-email');
if (navigator.clipboard?.writeText) {
  const status = document.querySelector('.email [role=status]');
  const address = document.querySelector('.email a');
  let reset;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = copyButton.dataset.confirm;
      copyButton.querySelector('use').setAttribute('href', '#check');
      clearTimeout(reset);
      reset = setTimeout(() => {
        status.textContent = '';
        copyButton.querySelector('use').setAttribute('href', '#copy');
      }, 2400);
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(address);
      status.textContent = document.documentElement.lang === 'es'
        ? 'Copia el texto seleccionado.' : 'Copy the selected text.';
    }
  });
}
