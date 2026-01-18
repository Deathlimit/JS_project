
        function zero_first_format(value)
        {
            if (value < 10)
            {
                value='0'+value;
            }
            return value;
        }

        function format2(value)
        {
            value = value % 12;
            return value;
        }
        function date_time()
        {
            var current_datetime = new Date();
            var day = zero_first_format(current_datetime.getDate());
            var month = zero_first_format(current_datetime.getMonth()+1);
            var year = current_datetime.getFullYear();
            var ampm = current_datetime.getHours() >= 12 ? 'PM' : 'AM';
            var hours = format2(current_datetime.getHours());
            var minutes = zero_first_format(current_datetime.getMinutes());
            var seconds = zero_first_format(current_datetime.getSeconds());
            var day_nedeli = current_datetime.getDay();
            if (day_nedeli == 1) day_nedeli = "Понедельник";
            else if (day_nedeli == 2) day_nedeli = "Вторник";
            else if (day_nedeli == 3) day_nedeli = "Среда";
            else if (day_nedeli == 4) day_nedeli = "Четверг";
            else if (day_nedeli == 5) day_nedeli = "Пятница";
            else if (day_nedeli == 6) day_nedeli = "Суббота";
            else if (day_nedeli == 7) day_nedeli = "Воскресенье";
            return day+"-"+month+"-"+year+", "+day_nedeli+". "+hours+":"+minutes+":"+seconds + " " + ampm;
        }
        document.getElementById('current_date_time_block').innerHTML = date_time();
        

                