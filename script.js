const $ = (s) => document.querySelector(s);
const modal = $('#modal');
function showNote(message) {
  $('#modalText').textContent = message;
  modal.classList.add('open');
}
function closeNote() { modal.classList.remove('open'); }
document.querySelectorAll('.moment').forEach(card => card.addEventListener('click', () => showNote(card.dataset.note)));
$('#wish').addEventListener('click', () => showNote('I hope something lovely finds you today. And if it doesn’t, I hope you remember that you are still worthy of a gentle day.'));
$('#close').addEventListener('click', closeNote);
$('#keep').addEventListener('click', closeNote);
modal.addEventListener('click', e => { if (e.target === modal) closeNote(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNote(); });
$('#themeToggle').addEventListener('click', () => {
  const night = document.body.classList.toggle('night');
  $('#themeToggle').textContent = night ? '☀ Day mode' : '☾ Night mode';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', night ? '#202d2b' : '#172b27');
});
const field = $('.fireflies');
for (let i=0;i<24;i++) {
  const dot = document.createElement('i');
  dot.style.left = Math.random()*100+'%';
  dot.style.top = Math.random()*100+'%';
  dot.style.animationDelay = Math.random()*3+'s';
  dot.style.animationDuration = 2+Math.random()*3+'s';
  field.appendChild(dot);
}