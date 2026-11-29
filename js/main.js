// A theme preference, motion control and optional active-section navigation.
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const motionToggle = document.querySelector('#motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const savedTheme = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro');
  themeToggle.title = themeToggle.getAttribute('aria-label');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#121a17' : '#f1ece4';
}
setTheme(savedTheme() === 'dark' || savedTheme() === 'light' ? savedTheme() : systemTheme.matches ? 'dark' : 'light');
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});
systemTheme.addEventListener('change', event => { if (!savedTheme()) setTheme(event.matches ? 'dark' : 'light'); });

function setMotion(on) {
  root.dataset.motion = on ? 'on' : 'off';
  motionToggle.setAttribute('aria-label', on ? 'Pausar animaciones' : 'Activar animaciones');
  motionToggle.textContent = on ? 'Ⅱ Pausar' : '▷ Animar';
}
setMotion(!reducedMotion.matches);
motionToggle.hidden = reducedMotion.matches;
motionToggle.addEventListener('click', () => setMotion(root.dataset.motion !== 'on'));
reducedMotion.addEventListener('change', event => { setMotion(!event.matches); motionToggle.hidden = event.matches; });

const links = [...document.querySelectorAll('.bottom-nav a:not(.step-nav)')];
const sections = links.map(link => document.querySelector(link.hash));
const previous = document.querySelector('#previous-section');
const next = document.querySelector('#next-section');
function updateNavigation() {
  let index = 0;
  sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= innerHeight * .38) index = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
  links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
  [[previous, index - 1], [next, index + 1]].forEach(([link, i]) => {
    link.hidden = false;
    const disabled = !sections[i];
    link.setAttribute('aria-disabled', String(disabled));
    link.tabIndex = disabled ? -1 : 0;
    link.href = '#' + (disabled ? sections[index] : sections[i]).id;
  });
}
addEventListener('scroll', updateNavigation, { passive: true });
addEventListener('resize', updateNavigation);
updateNavigation();
