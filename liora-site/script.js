const dugme = document.querySelector('.menu-dugme');
const menu = document.getElementById('menu');
const ayarla = (acik) => {
  menu.classList.toggle('acik', acik);
  dugme.setAttribute('aria-expanded', acik);
  dugme.textContent = acik ? 'Kapat' : 'Menü';
};
dugme.addEventListener('click', () => ayarla(!menu.classList.contains('acik')));
menu.addEventListener('click', (e) => e.target.closest('a') && ayarla(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('acik')) { ayarla(false); dugme.focus(); }
});
