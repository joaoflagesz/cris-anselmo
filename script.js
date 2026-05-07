const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
window.addEventListener('scroll', () => {
  document.getElementById('topbar').style.background = window.scrollY > 20 ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.78)';
});
