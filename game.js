<!doctype html>
<html lang="en">

<head>
    <title>HTML Document Template</title>
    <meta charset="UTF-8">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
    <link rel="shortcut icon" href="favicon.ico" type="image/x-icon">
    <link rel="shortcut icon" href="favicon.png" type="image/x-icon">
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    <link rel="icon" href="favicon.png" type="image/x-icon">
    <style>
        .dropdown {
            display: inline-block;
            position: relative;
        }

        .dropdown-content {
            display: none;
            position: absolute;
            z-index: 1;
        }

        .dropdown-content a {
            display: block;
        }

        .show {
            display: contents;
        }

        .text {
            font-size: 1.5rem;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .grid {
            position: relative;
            display: grid;
            grid-template-columns: 300px 300px 300px;
            grid-template-rows: 300px 300px;
            justify-content: center;

        }

        .n4 {
            border: 5px solid black;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 2.5rem;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .fifthnum {}

        .hight {
            height: 350px;
        }

        .sixnumblock {
            position: relative;
            width: 1000px;
            height: 500px;
            border: 5px solid black;
            display: flex;
            flex-direction: row-reverse;
        }

        .moveMe {
            width: 50px;
            height: 50px;
            position: absolute;
            top: 230px;
            right: 30px;
            border: 1px solid black;
            background-image: url('https://sun9-1.userapi.com/s/v1/if2/PkE0ZOWnB7TtAO8aOoxZqMj8pFxciEzjWsh6Krf3AZ74EWI-Z9MKZvku8NcfPMXdLiHHTTYIyeTjlpsqsfd7rJ9s.jpg?size=100x79&quality=95&type=album');
            background-repeat: no-repeat;
            background-size: cover;
            background-position: -5px 0px;
        }

        #menu {
            width: 200px;
            padding: 10px;
            background-color: #f0f0f0;
        }

        .item {
            cursor: pointer;
            padding: 5px;
            margin-bottom: 5px;
            border: 1px solid #ccc;
        }

        .item:hover {
            background-color: #e0e0e0;
        }

        #image {
            background-image: url('https://i.ytimg.com/vi/OvvY112ME6U/maxresdefault.jpg');
            background-position: 50%;
            background-size: cover;
            top: 0;
            left: 0;
            width: 300px;
            height: 300px;
            background-repeat: no-repeat;
        }

        #text {
            top: 100px;
            position: absolute;
            color: black;
            font-size: 24px;
            opacity: 0;
            pointer-events: none;
        }

        .pole_bg {
            display: flex;
            justify-content: center;
            width: 1000px;
            height: 1000px;
            background-color: darkgoldenrod;
            border: 2px solid black;
            border-radius: 5px;
        }

        .inputsize {
            height: 30px;
            width: 300px;
            font-size: 15 px;

        }

        .error {
            color: red;
            font-size: 20px;
            margin-top: 5px;
        }

        form {
            margin-top: 30px;
            display: flex;
            flex-direction: column;
            font-size: 25px;
            font-weight: bold;
        }

        #start {
            width: 100px;
            height: 70px;
            background-color: aqua;
        }

        .prikol {
            display: flex;
            justify-content: space-between;
        }

        p {
            display: flex;
            flex-direction: row;
        }

        .vajno {
            color: red;
            font-size: 25px;
            position: relative;
            top: -5px;
        }

        @import url('https://fonts.googleapis.com/css?family=Geo');

        #game {
            border: 2px solid #e0e0e0;
            position: relative;
            top: 30px;
            left: 30px;
            width: 1000px;
            height: 1000px;
        }

        canvas {
            display: block;
            border: 2px solid #e0e0e0;
            left: 300px;
        }

        .control-panel {
            display: flex;
            justify-content: space-between;
        }


        .ctrl-button {
            font-size: 18px;
            font-family: 'Geo', sans-serif;
            color: #e0e0e0;
            text-decoration: none;
            text-transform: uppercase;
            display: block;
            line-height: 32px;
            border: 2px solid #e0e0e0;
            text-align: center;
            flex: 1;
        }

        .ctrl-button:hover {
            background: #e0e0e0;
        }

        .ctrl-button:hover#ctrl_1 {
            color: #ec407a;
        }

        .ctrl-button:hover#ctrl_2 {
            color: #689f38;
        }

        .ctrl-button:hover#ctrl_3 {
            color: #00acc1;
        }

        .info-panel {
            font-size: 16px;
            font-family: 'Geo', sans-serif;
            background: #e0e0e0;
            color: #212121;
            line-height: 24px;
            padding: 0 8px;
            cursor: default;
            text-align: center;
            display: flex;
            justify-content: space-between;
        }

        .info-panel span {
            display: block;
        }

        .info_generation {
            color: #689f38;
        }

        .info_life-cell {
            color: #ec407a;
        }

        .info_speed {
            color: #00acc1;
        }

        .separator {
            margin: 0 8px;
        }


    </style>
</head>

<body>
    <div>Правила:
        <p>Живая клетка, у которой меньше двух соседей умирает от одиночества</p>
        <p>Живая клетка, у которой два или три соседа продолжает жить</p>
        <p>Живая клетка, у которой больше трех соседей умирает от перенаселения</p>
        <p> Мертвая клетка, у которой три живых соседа, становится живой</p>
    </div>
                    <div id="game">

                        <div class="control-panel">
                            <div class="logo-container">
                                <div class="logo"></div>
                            </div>

                            <a href="#" class="ctrl-button" id="ctrl_1">Start</a>
                            <a href="#" class="ctrl-button" id="ctrl_2">Create world</a>
                            <a href="#" class="ctrl-button" id="ctrl_3">Reset</a>
                        </div>

                        <canvas id="world"></canvas>

                        <div class="info-panel">
                            <span class="info_generation">Generation: </span>
                            <span id="info_generation">0</span>

                            <span class="separator">|</span>
                            <span class="info_life-cell">Life cell: </span>
                            <span id="info_life-cell">0</span>

                            <span class="separator">|</span>
                            <span class="info_speed">Speed: </span>
                            <span id="info_speed">0</span>
                            <span>ms</span>

                        </div>
                    </div>




        </div>
        <script src="1script.js"></script>
        <script src="garmoshka.js"></script>
        <script src="2script.js"></script>
        <script src="3script.js"></script>
        <script src="4script.js"></script>
        <script src="5script.js"></script>
        <script src="6script.js"></script>
        <script src="7script.js"></script>
        <script src="8script.js"></script>
        <script src="9script.js"></script>
        <script src="11script.js"></script>
        <script>
            setInterval(function () { document.getElementById('current_date_time_block2').innerHTML = date_time(); }, 100);
            createCalendar(calendar, year, mon, day);
            let interval = 1000;
            let textsArr = ['Как', 'Же', 'Я', 'Люблю', 'КубГУ', '❤'];
            displayText(textsArr, interval);
            let movableElement = document.getElementById('movableElement');
        </script>
</body>


</html>