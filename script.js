const shareBtn = document.querySelector(".card__btn");
const footer = document.querySelector(".card__content-footer");
const socialMenu = document.querySelector(".card__social-media");

shareBtn.addEventListener('click', () => {
  // Alterna Estados
  const isExpanded = shareBtn.getAttribute('aria-expanded') === 'true';
  
  shareBtn.setAttribute('aria-expanded', !isExpanded);
  shareBtn.classList.toggle('card__btn--active');
  footer.classList.toggle('card__content-footer--active');
  socialMenu.classList.toggle('card__social-media--show');
})

// cerrar si se hace click por fuera
document.addEventListener('click', (e) => {
  if (!footer.contains(e.target) && socialMenu.classList.contains('card__social-media--show')) {
    shareBtn.classList.remove('card__btn--active');
    footer.classList.remove('card__content-footer--active');
    socialMenu.classList.remove('card__social-media--show');
    shareBtn.setAttribute('aria-expanded', false);
  }
})


