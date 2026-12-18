const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const filters = [...document.querySelectorAll('.filter')];
const papers = [...document.querySelectorAll('.pub')];
const search = document.querySelector('#publication-search');
const empty = document.querySelector('#no-results');
let active = 'all';
function filterPublications(){
  const q = search.value.trim().toLowerCase();
  let total = 0;
  papers.forEach(p => {const matches = (active==='all'||p.dataset.category.split(' ').includes(active)) && p.textContent.toLowerCase().includes(q); p.hidden=!matches; if(matches)total++;});
  empty.hidden=total!==0;
}
filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;filters.forEach(f=>{const on=f===b;f.classList.toggle('active',on);f.setAttribute('aria-pressed',String(on))});filterPublications()}));
search.addEventListener('input',filterPublications);
