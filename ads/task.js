const rotators = document.querySelectorAll('.rotator');

rotators.forEach(rotator => {
  let activeIndex = 0;
  const cases = rotator.querySelectorAll('.rotator__case');
  
  function rotate() {
    // Убираем активный класс у текущего
    cases[activeIndex].classList.remove('rotator__case_active');
    
    // Переходим к следующему
    activeIndex = (activeIndex + 1) % cases.length;
    
    // Добавляем активный класс
    cases[activeIndex].classList.add('rotator__case_active');
  }
  
  // Запускаем ротацию каждую секунду
  setInterval(rotate, 1000);
});