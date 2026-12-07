// ===== Мобильное меню =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// ===== Граница шапки при прокрутке =====
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Появление блоков при скролле =====
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// ===== Калькулятор =====
// Цена за м² указана в value у радиокнопок, доплаты — в value у чекбоксов.
// Минимальная стоимость заказа:
const MIN_PRICE = 2500;

const calcForm = document.getElementById('calcForm');
const area = document.getElementById('area');
const areaOut = document.getElementById('areaOut');
const total = document.getElementById('total');
const fmt = new Intl.NumberFormat('ru-RU');

function calculate() {
  const perMeter = Number(calcForm.querySelector('input[name="type"]:checked').value);
  const extras = [...calcForm.querySelectorAll('input[type="checkbox"]:checked')]
    .reduce((sum, el) => sum + Number(el.value), 0);
  const base = Math.max(perMeter * Number(area.value), MIN_PRICE);
  const sum = Math.round((base + extras) / 100) * 100;

  areaOut.textContent = area.value;
  total.textContent = `${fmt.format(sum)} сом`;
}

calcForm.addEventListener('input', calculate);
calculate();

// ===== Форма заявки =====
const contactForm = document.getElementById('contactForm');
const note = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.elements.name;
  const phone = contactForm.elements.phone;
  const phoneOk = phone.value.replace(/\D/g, '').length >= 9;

  name.classList.toggle('is-invalid', !name.value.trim());
  phone.classList.toggle('is-invalid', !phoneOk);

  if (!name.value.trim() || !phoneOk) {
    note.className = 'form__note is-error';
    note.textContent = 'Пожалуйста, укажите имя и номер телефона.';
    return;
  }

  // Здесь можно подключить отправку на сервер, в Telegram-бот или CRM.
  note.className = 'form__note is-ok';
  note.textContent = `Спасибо, ${name.value.trim()}! Мы скоро перезвоним.`;
  contactForm.reset();
});

// ===== Год в подвале =====
document.getElementById('year').textContent = new Date().getFullYear();
