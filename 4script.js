function displayText(textArr, interval) { //принимаем массив элементов и интервал
    let Index = 0; //индекс, показывающий в каком мы блоке
    let blocks = document.querySelectorAll('.n4'); //выбираем все элементы с id='.n4'
    function jump() {
        let prevIndex = Index === 0 ? textArr.length - 1 : Index - 1; //Создаем предыдущий индекс, который равен последнему индексу массива, если index=0
        blocks[prevIndex % blocks.length].textContent = ''; //очищается текст предыдущего элемента из массива textArr
        blocks[Index % blocks.length].textContent = textArr[Index]; //устанавливается текст текущего элемента из массива textArr
        Index = (Index + 1) % textArr.length; //обновляется переменная Index, чтобы перейти к следующему тексту в массиве textArr. если Index достигает конца массива, он возвращается к началу.
        setTimeout(jump, interval); //функция jump вызывается через определенный интервал времени interval
    } 
    jump();
}