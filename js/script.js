// Licht auf den Buttons folgt der Maus
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('pointermove', e => {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    btn.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

// Sehr leichter Parallax-Effekt beim Hintergrundbild
const bg = document.getElementById('bg');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) {
  window.addEventListener('pointermove', e => {
    const x = (e.clientX / innerWidth - .5) * -16;
    const y = (e.clientY / innerHeight - .5) * -10;
    bg.style.setProperty('--px', x + 'px');
    bg.style.setProperty('--py', y + 'px');
  });
}
