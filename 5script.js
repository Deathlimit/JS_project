function createList() {
    let ul = document.createElement('ul');

    while (true) {
        let content = prompt('Введите содержимое пункта списка (нажмите ESC для завершения):');
        
        if (content === null || content === '') {
            break;
        }
        
        let li = document.createElement('li'); 
        li.textContent = content; 
        ul.appendChild(li);
    }

    let fivenum = document.getElementById('fivenum');
    fivenum.appendChild(ul);
    
}
createListButton = document.getElementById('createListButton');
createListButton.addEventListener('click', createList);

document.getElementById('swapElementsButton').addEventListener('click', function() { //когда кнопка будет нажата, выполнится функция, переданная как аргумент
    let lis = document.querySelectorAll('ul li');                                    //находим все элементы списка (теги <li>) внутри тега <ul> и сохраняем их в переменную lis
    lis.forEach(function(li, index) {                                                //перебираем все найденные элементы списка <li> с помощью метода forEach. каждый элемент списка
                                                                                     // будет передан в функцию
        li.addEventListener('click', function()                                      //для каждого элемента списка добавляется слушатель нажатия'
        {
            if (index < lis.length - 1) {                                            //проверяем, не выйдем ли за пределы, и меняем
                nextelement = lis[index + 1]; 
                temp = nextelement.textContent;
                nextelement.textContent = li.textContent;
                li.textContent = temp; }
        }
            );
        }
    );
}
);