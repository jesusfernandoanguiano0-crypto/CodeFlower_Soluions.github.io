/* ============================================================
  CodeFlower-Solutions — main.js
   ============================================================ */

'use strict';

/* ── Navbar scroll effect ── */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile hamburger ── */
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)'  : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

/* ── Active nav link (highlight current page) ── */
(function setActiveLink(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    a.classList.toggle('active', href === path);
  });
})();

/* ── Floating petals ── */
function initPetals(){
  const container = document.querySelector('.hero-petals');
  if(!container) return;
  const colors = ['#4ade80','#86efac','#d4a017','#bbf7d0'];
  for(let i = 0; i < 18; i++){
    const el = document.createElement('div');
    el.className = 'petal';
    const size = Math.random()*6 + 3;
    el.style.cssText = `
      left: ${Math.random()*100}%;
      width: ${size}px; height: ${size}px;
      background: ${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration: ${Math.random()*12 + 8}s;
      animation-delay: ${Math.random()*10}s;
      border-radius: ${Math.random()>.5 ? '50%' : '40% 60% 60% 40%'};
      opacity: .45;
    `;
    container.appendChild(el);
  }
}
initPetals();

/* ── Intersection Observer — reveal animations ── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: .12 });
revealEls.forEach(el => observer.observe(el));

/* ── Counter animation ── */
function animateCounter(el, end, duration=1800){
  const startTime = performance.now();
  function update(now){
    const progress = Math.min((now - startTime)/duration, 1);
    const ease = 1 - Math.pow(1-progress, 3);
    el.textContent = Math.floor(ease*end) + (el.dataset.suffix || '');
    if(progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('[data-counter]');
if(counters.length){
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        const el  = e.target;
        const end = parseInt(el.dataset.counter, 10);
        animateCounter(el, end);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: .5 });
  counters.forEach(c => counterObs.observe(c));
}

/* ── Contact form ── */
const form = document.getElementById('contactForm');
form?.addEventListener('submit', function(e){
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  const original = btn.textContent;
  btn.textContent = 'Enviando…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
    this.reset();
    const success = document.getElementById('formSuccess');
    if(success){ success.style.display = 'flex'; setTimeout(()=> success.style.display='none', 5000); }
  }, 1600);
});

/* ── Smooth internal link clicks (mobile menu close) ── */
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks?.classList.remove('open'));
});

/* ── Tooltip on hover for org chart cards ── */
document.querySelectorAll('.person-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.style.zIndex = '10');
  card.addEventListener('mouseleave', () => card.style.zIndex = '');
});
