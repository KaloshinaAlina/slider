document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.slider__img'); // Выбираем все изображения слайдера
    const arrows = document.querySelectorAll('.arrow'); // Выбираем все элементы-стрелки
    const dots = document.querySelectorAll('.dot'); // Выбираем все точки (доты) слайдера
    let indexImages = 0; // Индекс текущего изображения
  
    // Функция для показа изображения по его индексу
    function showImage(index) {
        // Проверяем, чтобы индекс был в пределах допустимых значений
        if (index < 0 || index >= images.length) {
            return;
        }

        // Убираем класс 'active' у всех изображений и точек
        images.forEach(image => image.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Добавляем класс 'active' к текущему изображению и точке
        images[index].classList.add('active');
        dots[index].classList.add('active');

        // Обновляем индекс текущего изображения
        indexImages = index;
    }

    // Добавляем обработчики клика для стрелок
    arrows.forEach(arrow => {
        arrow.addEventListener('click', () => {
            if (arrow.classList.contains('left')) {
                indexImages = indexImages === 0 ? images.length - 1 : indexImages - 1;
            } else if (arrow.classList.contains('right')) {
                indexImages = indexImages === images.length - 1 ? 0 : indexImages + 1;
            }
            console.log(indexImages);
            showImage(indexImages); // Вызываем функцию showImage для обновления отображения
        });
    });

    // Добавляем обработчики клика для точек (дотов)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showImage(index);
            console.log(index); // Показываем изображение по индексу точки
        });
    });

    // Показываем первое изображение при загрузке страницы
    showImage(0); 
});
