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

// Keep query values inside the site’s six approved views.
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const choices = all('[data-choice]');
const cases = all('[data-case]');
const robotDemo = one('#robot-demo');
const overview = {
  title: one('#role').textContent,
  bio: one('#summary').textContent,
  cases: cases.map(button => button.dataset.case).join(' ')
};

function refreshLinks() {
  const url = new URL(location.href);
  for (const link of all('[data-language]')) {
    link.href = (link.dataset.language === 'en' ? '/en/' : '/') + url.search + url.hash;
  }
}

function showCase(id) {
  const selected = cases.find(button => button.dataset.case === id);
  const player = one('video', robotDemo);
  if (!player.paused) player.pause();
  robotDemo.hidden = !selected.hasAttribute('data-robot-demo');
  for (const button of cases) {
    const active = button.dataset.case === id;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}

for (const button of cases) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const url = new URL(location.href);
    url.searchParams.set('case', button.dataset.case);
    history.replaceState(null, '', url);
    showCase(button.dataset.case);
    refreshLinks();
  });
}
one('#case-choices').hidden = false;

for (const pipeline of all('.pipeline')) {
  const steps = all('button', pipeline);
  function showStep(selected) {
    for (const button of steps) {
      button.setAttribute('aria-pressed', String(button === selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
    }
  }
  for (const button of steps) button.addEventListener('click', () => showStep(button));
  showStep(steps[0]);
  pipeline.hidden = false;
}

function loadFocus() {
  const params = new URL(location.href).searchParams;
  const requested = params.get('focus');
  const key = requested === 'architecture' ? 'lead' : requested;
  const selected = choices.find(button => button.dataset.choice === key);
  const view = selected?.dataset || overview;
  for (const button of choices) button.setAttribute('aria-pressed', String(button === selected));
  one('#role').textContent = view.title;
  one('#summary').textContent = view.bio;
  for (const text of all('[data-view]')) {
    text.hidden = text.dataset.view !== (selected?.dataset.choice || 'backend');
  }
  const order = view.cases.split(' ');
  for (const id of order) one('#case-choices').append(cases.find(button => button.dataset.case === id));
  const project = params.get('case');
  showCase(order.includes(project) ? project : order[0]);
  refreshLinks();
}

for (const button of choices) {
  button.addEventListener('click', () => {
    const next = new URL(location.href);
    next.searchParams.delete('case');
    if (button.getAttribute('aria-pressed') === 'true') next.searchParams.delete('focus');
    else next.searchParams.set('focus', button.dataset.choice);
    history.replaceState(null, '', next);
    loadFocus();
  });
}
one('.focus-bar').hidden = false;
loadFocus();
window.addEventListener('hashchange', refreshLinks);
window.addEventListener('popstate', loadFocus);

const nodes = all('[data-node]');
let activeIndex = 0;
function selectNode(index) {
  activeIndex = (index + nodes.length) % nodes.length;
  const node = nodes[activeIndex];
  for (const button of nodes) {
    button.setAttribute('aria-pressed', String(button === node));
    document.getElementById('node-' + button.dataset.node).classList.toggle('active', button === node);
  }
  one('#node-detail').textContent = node.dataset.text;
  one('#counter').textContent = (activeIndex + 1) + ' / ' + nodes.length;
}
nodes.forEach((button, index) => {
  button.disabled = false;
  button.addEventListener('click', () => selectNode(index));
});
one('#previous').addEventListener('click', () => selectNode(activeIndex - 1));
one('#next').addEventListener('click', () => selectNode(activeIndex + 1));
one('.controls').hidden = false;
selectNode(0);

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
