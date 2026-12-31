const demo = document.querySelector('.demo');
const toggle = demo.querySelector('button');
const statusText = demo.querySelector('[role="status"]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.how-intro, .preview, .steps li, .features li, .support h2')
    .forEach(element => reveal.observe(element));
}

// One continuous waveform, cut at the same two positions as the image.
let index = 0;
for (const wave of demo.querySelectorAll('.wave')) {
  const count = Number.parseInt(wave.parentElement.querySelector('b').textContent, 10);
  wave.setAttribute('viewBox', '0 0 ' + count * 5 + ' 40');
  wave.setAttribute('preserveAspectRatio', 'none');
  let path = '';
  for (let i = 0; i < count; i++, index++) {
    const envelope = 10 + 3 * Math.sin(index * .48) + 4 * Math.sin(index * .22);
    const amplitude = 2 + envelope * (.56 + .44 * Math.sin(index * 16.7));
    path += 'M' + (i * 5 + 2.5) + ' ' + (20 - amplitude) + 'v' + (2 * amplitude);
  }
  const bars = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  bars.setAttribute('d', path);
  wave.append(bars);
}

function showDemo(whole) {
  demo.classList.remove('initial');
  demo.classList.toggle('whole', whole);
  toggle.querySelector('span').textContent = whole ? 'Разделить' : 'Собрать обратно';
  statusText.textContent = whole ? 'Файл собран. SHA-256 совпадает' : 'Три части по 49 ГБ, 49 ГБ и 22 ГБ';
}

let introTimer;
if (!reducedMotion.matches) {
  demo.classList.add('whole', 'initial');
  toggle.querySelector('span').textContent = 'Разделить';
  statusText.textContent = 'Фильм.mov, 120 ГБ';
  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .35) return;
    observer.disconnect();
    await demo.querySelector('img').decode().catch(() => {});
    if (demo.classList.contains('initial')) {
      introTimer = setTimeout(() => showDemo(false), 650);
    }
  }, { threshold: .35 });
  observer.observe(demo);
}
toggle.addEventListener('click', () => {
  clearTimeout(introTimer);
  showDemo(!demo.classList.contains('whole'));
});

const preview = document.querySelector('.preview');
const screenshot = preview.querySelector('img');
const themeButtons = preview.querySelectorAll('button');
for (const button of themeButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const light = button.dataset.theme === 'light';
    preview.classList.toggle('light', light);
    screenshot.src = light ? 'assets/preview.png' : 'assets/preview-dark.png';
    screenshot.alt = screenshot.alt.replace(/(тёмной|светлой) теме/, light ? 'светлой теме' : 'тёмной теме');
    for (const other of themeButtons) other.setAttribute('aria-pressed', other === button);
    if (!reducedMotion.matches) {
      screenshot.animate([{ opacity: .5 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    }
  });
}

const menu = document.querySelector('.menu-button');
const nav = menu.closest('nav');
const setExpanded = value => menu.setAttribute('aria-expanded', value);
menu.addEventListener('click', () => setExpanded(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setExpanded(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target)) setExpanded(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setExpanded(false);
    menu.focus();
  }
});
