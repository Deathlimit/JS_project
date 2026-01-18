        function createCalendar(element, year, month, day) {

            let mon = month;
            let yrmonth = new Date(year, mon);
            let months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
            let table = '<table>';
            table += '<tr><th colspan = "7">' + months[yrmonth.getMonth()] + '</th></tr>';
            table += '<tr><th>Пн</th><th>Вт</th><th>Ср</th><th>Чт</th><th>Пт</th><th>Сб</th><th>Вс</th></tr><tr>';


            for (let i = 0; i < getDay(yrmonth); i++) {
                table += '<td></td>';
            }


            while (yrmonth.getMonth() == mon) {
                if ((getDay(yrmonth) % 7 != 6) && (yrmonth.getDate()==day)) {
                    table += '<td bgcolor = "#008000">' + yrmonth.getDate() + '</td>';
                }
                else if ((getDay(yrmonth) % 7 != 6)) {
                    table += '<td>' + yrmonth.getDate() + '</td>';
                }
                if ((getDay(yrmonth) % 7 == 6) && (yrmonth.getDate()==day))  {
                    table += '<td bgcolor = "#008000">' + yrmonth.getDate() + '</td>';
                    table += '</tr><tr>';
                }
                else if (getDay(yrmonth) % 7 == 6)   {
                    table += '<td bgcolor = "#FA8072">' + yrmonth.getDate() + '</td>';
                    table += '</tr><tr>';
                }

                yrmonth.setDate(yrmonth.getDate() + 1);
            }


            if (getDay(yrmonth) != 0) {
                for (let i = getDay(yrmonth); i < 7; i++) {
                    table += '<td></td>';
                }
            }

            // закрыть таблицу
            table += '</tr></table><p></p>';

            element.innerHTML = table;
        }

        function getDay(date) {
            let day = date.getDay();
            if (day == 0) day = 7;
            return day - 1;
        }

        var date = new Date();
        mon = date.getMonth();
        year = date.getFullYear();
        day  = date.getDate();


       