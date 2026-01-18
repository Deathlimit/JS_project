function fadeIn(element, dur) {        //принимаем что анимировать и длительность (продолжительность анимации)
    let alpha = 0;                        //начальное значение прозрачности
    let increment = 0.01;                   //значение увеличения прозрачности
    let interval = dur / (1 / increment); //интервал для обновления прозрачности
  
    let  timer = setInterval(() => {           //таймер, который будет выполняться пока прозрачность элемента не достигнет 1 
        alpha += increment;                    //увеличиваем прозрачность
      element.style.opacity = alpha;         //задаем значение элементу
      if (alpha >= 1) {                      //останавливаемся, как только достигнем 1    
        clearInterval(timer);
      }
    }, interval);
  }
  
  function fadeOut(element, dur) {
    let alpha = 1;
    let  decrement = 0.01;
    let  interval = dur / (1 / decrement);
  
    let  timer = setInterval(() => {
        alpha -= decrement;
      element.style.opacity = alpha;
      if (alpha <= 0) {
        clearInterval(timer);
      }
    }, interval);
  }
  
  let  image = document.getElementById('image');
  let  text = document.getElementById('text');
  
  image.addEventListener('mouseenter', () => {     //при наведении запускаем
    fadeOut(image, 500);
    fadeIn(text, 500);
  });
  
  image.addEventListener('mouseleave', () => {   //когда уводим запускаем
    fadeIn(image, 500);
    fadeOut(text, 500);
  });