const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const narrow = window.matchMedia('(max-width: 720px)');

function syncMenu() {
  menu.hidden = !narrow.matches;
  navigation.hidden = narrow.matches;
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  navigation.hidden = expanded;
});

navigation.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches) {
    syncMenu();
    menu.focus();
  }
});

narrow.addEventListener('change', syncMenu);
syncMenu();

const filters = document.querySelector('.filters');
if (filters) {
  const cards = [...document.querySelectorAll('.service-list .service-card')];
  const buttons = [...filters.querySelectorAll('button')];
  const status = document.querySelector('#filter-status');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const group = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = group !== 'All' && card.dataset.group !== group; });
    const visible = cards.filter(card => !card.hidden).length;
    status.textContent = `${visible} ${visible === 1 ? 'service' : 'services'} shown.`;
  });
}

const form = document.querySelector('#enquiry');
if (form) {
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = new FormData(form);
    const body = [
      `Name: ${details.get('name')}`,
      `Email: ${details.get('email')}`,
      `Phone: ${details.get('phone') || 'Not provided'}`,
      `Format: ${details.get('format') || 'Not selected'}`,
      '',
      details.get('message')
    ].join('\n');
    const status = document.querySelector('#enquiry-status');
    status.textContent = 'Send the draft from your email app. You can also email us directly using the address on this page.';
    window.location.href = `mailto:iconicadvertisers23@gmail.com?subject=Outdoor%20advertising%20enquiry&body=${encodeURIComponent(body)}`;
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observe = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('shown');
      observe.unobserve(entry.target);
    });
  }, { threshold: 0.07 });
  document.documentElement.classList.add('motion');
  document.querySelectorAll('[data-reveal]').forEach(element => observe.observe(element));
}
