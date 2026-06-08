const book = document.getElementById('book');

document.querySelectorAll('.font-size').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Убираем активный класс у всех
    document.querySelectorAll('.font-size').forEach(el => 
      el.classList.remove('font-size_active')
    );
    
    // Делаем текущий активным
    link.classList.add('font-size_active');
    
    // Убираем все классы размера
    book.classList.remove('book_fs-big', 'book_fs-small');
    
    // Добавляем нужный класс
    const size = link.dataset.size;
    if (size === 'big') {
      book.classList.add('book_fs-big');
    } else if (size === 'small') {
      book.classList.add('book_fs-small');
    }
  });
});