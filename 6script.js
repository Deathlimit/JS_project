function moveHover(element) {
    element.addEventListener('mouseover', function(event)       // Вызываем функцию при наведении на объект
    {
        let currentLeft = parseInt(window.getComputedStyle(element).left); //Смотрим текущее положение
        if (currentLeft <= 20) {                                // Проверяем, достиг ли элемент левого края
            element.style.left = 915 + 'px';                    // Если достиг, возвращаем его на изначальное положение
        } 
        else 
        {   element.style.left = (currentLeft - 20) + 'px'; }   // В противном случае сдвигаем его на 20px влево
    });
}
moveHover(movableElement);


