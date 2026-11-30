// Theme preference and active-section navigation.
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const savedTheme = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
function setTheme(theme) {
  root.dataset.theme = theme;
  const english = root.lang === 'en';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? (english ? 'Use light theme' : 'Activar tema claro') : (english ? 'Use dark theme' : 'Activar tema oscuro'));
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

const hireButtons = document.querySelector('.hire-buttons');
const hireYes = document.querySelector('#hire-yes');
const hireNo = document.querySelector('#hire-no');
const hireMessage = document.querySelector('#hire-message');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
hireNo.hidden = false;
function resetHirePosition() {
  hireYes.style.removeProperty('--yes-offset');
}
hireButtons.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType !== 'mouse') return;
  const rect = hireNo.getBoundingClientRect();
  const near = event.clientX >= rect.left - 20 && event.clientX <= rect.right + 20 && event.clientY >= rect.top - 20 && event.clientY <= rect.bottom + 20;
  if (near) hireYes.style.setProperty('--yes-offset', `${hireNo.offsetLeft - hireYes.offsetLeft}px`);
});
hireButtons.addEventListener('pointerleave', resetHirePosition);
hireButtons.addEventListener('focusin', resetHirePosition);
addEventListener('resize', resetHirePosition);
finePointer.addEventListener('change', resetHirePosition);
hireNo.addEventListener('click', () => {
  hireButtons.classList.add('is-teasing');
  hireMessage.textContent = root.lang === 'en' ? 'Are you sure? I make great mate 🧉' : '¿Seguro? Mirá que preparo buenos mates 🧉';
});
