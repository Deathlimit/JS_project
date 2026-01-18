function fade(element, callback) {                                 
    let opacity = 1;                            //степень исчезания
    let timer = setInterval(function () {       //вызываем функцию каждые 50ms
        if (opacity <= 0.1) {               
            clearInterval(timer);               //останавливаем вызов функции,
            element.style.display = 'none';     //удаляем этот элемент
            if (callback) callback();           //возвращаемся обратно
        }
        element.style.opacity = opacity;        //меняем степень исчезания
        opacity = opacity - opacity * 0.15;
    }, 50);                                     //интервал вызова функции
}

function Menu() {
    let menu = document.getElementById("menu"); 
    let items = menu.getElementsByClassName("item");

    for (let i = 0; i < items.length; i++) {                        //проходим по всем элементам menu
        items[i].addEventListener("click", function () {            //каждому элементу даём слушателя на клик, который вызывает функцию
            let currItem = this;                                    //выбираем текущий элемент
            fade(currItem, function () {                            //вызываем для него функцию исчезновения и проверяем, остались ли элементы в меню
                let allItemsHidden = true;
                for (let j = 0; j < items.length; j++) {
                    if (items[j].style.display !== 'none') {
                        allItemsHidden = false;
                    }
                }
                if (allItemsHidden) {                               //если все элементы скрыты, то выводим "Сладости закончились"
                    menu.innerHTML = "<p>Сладости закончились</p>";
                }   
            });
        });
    }
}
Menu();

