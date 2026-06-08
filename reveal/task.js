const reveals = document.querySelectorAll('.reveal');

function checkReveals() {
  reveals.forEach(reveal => {
    const rect = reveal.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible) {
      reveal.classList.add('reveal_active');
    }
  });
}

window.addEventListener('scroll', checkReveals);
checkReveals(); // проверка при первой загрузке