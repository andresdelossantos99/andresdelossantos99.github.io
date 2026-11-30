// Spanish remains in the HTML, so the site also works without JavaScript.
// Only trusted, local translation strings are inserted as markup.
const englishContent = {
  '.skip-link': 'Skip to content',
  '.hero-intro .eyebrow': '<span class="status-dot"></span> Hi, I’m Andy',
  '.hero-description': 'Three sides, one person. A journey through music, software development, and the curiosity to understand how things work.',
  '#gallery-label': 'Choose a side <span class="swipe-hint"> · Swipe →</span>',
  '.musician .card-caption small': '01 / MUSIC',
  '.musician .card-caption strong': 'Musician',
  '.developer .card-caption small': '03 / DEVELOPMENT',
  '.technician .card-caption small': '02 / REPAIRS',
  '.technician .card-caption strong': 'Technician',
  '.gallery-note': '<span aria-hidden="true">↳</span> Tap a card to explore that part of my story.',
  '#musica .eyebrow': '<span class="section-marker"></span> 01 / Music',
  '#musica-title': 'My journey in <em>music.</em>',
  '#musica .story-deck': 'Guitar, piano, composition, and the people who shared the journey.',
  '#musica .story-copy > p:nth-of-type(1)': 'My journey in music began in 1999, when I was eight. I studied classical guitar and sheet music for four consecutive years.',
  '#musica .story-copy > p:nth-of-type(2)': 'I then completed the foundation cycle of the Music program at EEM No. 500, where I met pianist Carlos Cerizola Jensen, who introduced me to the keyboard. I also met flutist and guitarist Diego Carrascal and other wonderful musicians and educators from Argentina’s Atlantic coast.',
  '#musica .story-copy > p:nth-of-type(3)': 'During that time, my brother Felipe de los Santos and I founded Mediapila, an emerging punk band from Villa Gesell with an irreverent, critical voice and a strong social commitment.',
  '#musica .story-copy > p:nth-of-type(4)': 'At 18, I enrolled in the Faculty of Fine Arts at UNLP, where I spent three years studying toward a degree in Music with a focus on Composition. That is where I learned much of what I know about acoustics, composition, and playing the piano.',
  '#musica .story-copy > p:nth-of-type(5)': 'I later took courses in guitar and bass repair and maintenance, and in recording and music production with Ableton.',
  '#musica .story-copy > p:nth-of-type(6)': 'At 20, I taught music for a year in public schools in Villa Gesell, including Secondary School No. 4, summer primary school, Primary Schools No. 3 and No. 6, and EEM No. 1, among others. I also taught at summer camps on two occasions.',
  '#musica .story-copy > p:nth-of-type(7)': 'Around that time, I joined Tamarisco Reggae and Planalto Reggae, playing keyboards and synthesizers in both bands simultaneously for a year.',
  '#desarrollo .eyebrow': '<span class="section-marker"></span> 03 / Development',
  '#dev-title': 'My journey as a <em>developer.</em>',
  '#desarrollo .story-deck': 'Learning, coding, and sharing what I learn.',
  '#desarrollo .story-copy > p:nth-of-type(1)': 'I began my journey as a developer in February 2025, after a great conversation with Robert, a programmer friend.',
  '#desarrollo .story-copy > p:nth-of-type(2)': 'I completed Henry’s six-month bootcamp and now work there as a Teaching Assistant while continuing my own studies.',
  '#desarrollo .story-copy > p:nth-of-type(3)': 'I took ten courses alongside my studies and interned at Bictus, a Colombian company where we built a search tool for Moura batteries.',
  '#desarrollo .story-copy > p:nth-of-type(4)': 'I am currently working on freelance projects while supporting other developers through the bootcamp.',
  '#desarrollo .action-link:nth-child(1)': 'My dev portfolio <span aria-hidden="true">↗</span><small>Work in progress</small>',
  '#desarrollo .action-link:nth-child(2)': 'Download my CV <span aria-hidden="true">↓</span><small>PDF · Spanish · November 2026</small>',
  '#tecnico .eyebrow': '<span class="section-marker"></span> 02 / Technical services',
  '#tech-title': 'Understanding how <em>things work.</em>',
  '#tecnico .story-deck': 'Curiosity, tools, and a passion for repairs.',
  '#tecnico .story-copy > p:nth-of-type(1)': 'My journey repairing PCs, phones, and tablets began at ROOTS, the cooperative where I currently work.',
  '#tecnico .story-copy > p:nth-of-type(2)': 'With the cooperative’s support and tools, I trained in phone and PC repair and complemented those skills with an advanced Excel course.',
  '#tecnico .story-copy > p:nth-of-type(3)': 'Hands-on experience and electrical fundamentals helped me develop an approach based on research, diagnosis, and solving technical problems.',
  '#tecnico .story-copy > p:nth-of-type(4)': 'Today I run DLS Servicio Técnico, my PC, phone, and tablet repair business. I continue training to expand my knowledge and improve every repair.',
  '#hire-title': 'Would you like to hire me?',
  '.hire-description': 'I’m a junior developer looking for an opportunity to grow within a team. I’ve already taken my first steps through an internship and freelance projects; I want to keep learning, contribute, and build my professional path.',
  '#sobre-mi .eyebrow': '<span class="section-marker"></span> Beyond work',
  '#about-title': 'A little more <em>about me.</em>',
  '#sobre-mi .lead': 'Beyond music, tools, and code, there is a part of my life I want to share. Carla and I have built a family together, and we are parents to Ámbar, our one-year-old daughter.',
  '#sobre-mi .story-copy > p:nth-of-type(2)': 'I also enjoy writing and sharing what I do. These spaces tell you a little more about me, my interests, and my journey.',
  '.family-photo figcaption': 'With Carla and Ámbar.',
  '#sobre-mi .action-link:nth-child(1)': 'My writing <span aria-hidden="true">↗</span><small>Blog · Spanish</small>',
  '#sobre-mi .action-link:nth-child(2)': 'My Instagram <span aria-hidden="true">↗</span><small>Personal</small>',
  '#sobre-mi .action-link:nth-child(3)': 'My YouTube channel <span aria-hidden="true">↗</span><small>Videos</small>',
  '.bottom-nav a[href="#sobre-mi"]:not(.step-nav)': '<span aria-hidden="true">☺</span>About me',
  '#hire-yes': 'Yes',
  '#hire-no': 'No',
  '.site-footer > a': 'Back to top ↑',
  '.bottom-nav a[href="#inicio"]:not(.step-nav)': '<span aria-hidden="true">⌂</span>Home',
  '.bottom-nav a[href="#musica"]:not(.step-nav)': '<span aria-hidden="true">♪</span>Music',
  '.bottom-nav a[href="#tecnico"]:not(.step-nav)': '<span aria-hidden="true">⚒</span>Repairs',
};
const englishAttributes = [
  ['.family-photo img', 'alt', 'Andrés, Carla, and their daughter Ámbar spending an afternoon in the park.'],
  ['.wordmark', 'aria-label', 'Andrés de los Santos — home'],
  ['a[title="LinkedIn"]', 'aria-label', 'LinkedIn (opens a new tab)'],
  ['a[title="GitHub"]', 'aria-label', 'GitHub (opens a new tab)'],
  ['.bottom-nav', 'aria-label', 'Main navigation'],
  ['#previous-section', 'aria-label', 'Previous section'],
  ['#next-section', 'aria-label', 'Next section'],
  ['#musica .story-art', 'alt', 'Andrés playing keyboards and synthesizers in his studio.'],
  ['#desarrollo .story-art', 'alt', 'Andrés coding at two monitors, wearing headphones, with mate on his desk.'],
  ['#tecnico .story-art', 'alt', 'Andrés repairing a phone at a well-lit workbench.'],
  ['meta[name="description"]', 'content', 'Meet Andrés de los Santos: musician, Full Stack developer, Teaching Assistant at Henry, and repair technician. Three sides, one story.'],
  ['meta[property="og:title"]', 'content', 'Andrés de los Santos | Three sides, one person'],
  ['meta[property="og:description"]', 'content', 'My journey through music, software development, and technical services.'],
  ['meta[property="og:locale"]', 'content', 'en_US'],
  ['meta[property="og:image:alt"]', 'content', 'Andrés de los Santos as a musician, developer, and repair technician.'],
  ['meta[name="twitter:description"]', 'content', 'Music, development, and technical services.'],
];
const translatedElements = Object.entries(englishContent).map(([selector, en]) => {
  const element = document.querySelector(selector);
  return { element, en, es: element.innerHTML };
});
const translatedAttributes = englishAttributes.map(([selector, attribute, en]) => {
  const element = document.querySelector(selector);
  return { element, attribute, en, es: element.getAttribute(attribute) };
});
const spanishTitle = document.title;
const languageToggle = document.querySelector('#language-toggle');
function setLanguage(language) {
  const english = language === 'en';
  root.lang = english ? 'en' : 'es-AR';
  translatedElements.forEach(item => { item.element.innerHTML = item[language]; });
  translatedAttributes.forEach(item => item.element.setAttribute(item.attribute, item[language]));
  document.title = english ? 'Andrés de los Santos | Musician, developer, and repair technician' : spanishTitle;
  languageToggle.setAttribute('aria-label', english ? 'Cambiar a español' : 'Switch to English');
  setTheme(root.dataset.theme);
  resetHirePosition();
  if (hireMessage.textContent) hireMessage.textContent = english ? 'Are you sure? I make great mate 🧉' : '¿Seguro? Mirá que preparo buenos mates 🧉';
  updateNavigation();
}
let savedLanguage;
try { savedLanguage = localStorage.getItem('language'); } catch {}
setLanguage(savedLanguage === 'en' ? 'en' : 'es');
languageToggle.hidden = false;
languageToggle.addEventListener('click', () => {
  const language = root.lang === 'en' ? 'es' : 'en';
  setLanguage(language);
  try { localStorage.setItem('language', language); } catch {}
});
