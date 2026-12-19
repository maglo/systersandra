// Header blir halvgenomskinlig när man scrollar
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobilmeny
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Stäng meny' : 'Öppna meny');
  document.body.style.overflow = open ? 'hidden' : '';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}));

// Mjuk inglidning av sektioner
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  // liten förskjutning för kort i samma rad
  if (el.closest('.cards, .pillars, .upcoming-grid')) {
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
  }
  io.observe(el);
});

// Nyhetsbrev – placeholder tills vi kopplar på en riktig tjänst (t.ex. Mailchimp/Brevo)
document.getElementById('signup').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.getElementById('form-note');
  note.textContent = 'Tack! Vi hör av oss när det händer något nytt. 🌿';
  e.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();

// Foton: laddas bara om filen finns, annars behålls illustrationen
document.querySelectorAll('[data-photo]').forEach((el) => {
  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = `url("${el.dataset.photo}")`;
    el.classList.add('has-img');
    el.closest('.card')?.classList.add('has-img');
    if (el.classList.contains('hero-photo')) el.closest('.hero').classList.add('has-photo');
  };
  img.src = el.dataset.photo;
});
