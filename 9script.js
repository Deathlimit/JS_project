let isFIOgood = false;
let isLogingood = false;
let isEmailgood = false;
let isPhonegood = false;
let isPasswordgood = false;
let isConfirmgood = false;
let isDategood = false;

// FIO

let fioInput = document.getElementById('FIO');
fioInput.addEventListener('keyup', function (event) {
    isFIOgood = false;
    let fioValue = fioInput.value.trim();
    let fiolength = fioInput.value.length;
    let fioError = document.getElementById('FIO-err');
    let fioReg = /^[а-яА-Я]+(-[а-яА-Я]+)*(\s[а-яА-Я]+)*$/;
    if (fiolength > 40) {
        fioError.textContent = 'Слишком много символов (>40)!';
    }
    else if (fiolength < 5){
        fioError.textContent = 'Слишком мало символов (<5)!';
    }
    else if (!fioReg.test(fioValue)) {
        fioError.textContent = 'Введите ФИО! (без цифр на русском языке)';
    } else {
        fioError.textContent = '';
        isFIOgood = true;
    }
});


// Login

let LoginInput = document.getElementById('Login');
LoginInput.addEventListener('keyup', function (event) {
    isLogingood = false;
    let LoginError = document.getElementById('Login-err');
    let LoginValue = LoginInput.value.trim();
    let LoginReg = /^[a-zA-Z0-9]{3,16}$/;
    if (!LoginReg.test(LoginValue)) {
        LoginError.textContent = 'Некорректный логин!';
    } else {
        LoginError.textContent = '';
        isLogingood = true;
    }
});

// Email

let emailInput = document.getElementById('Email');
emailInput.addEventListener('keyup', function (event) {
    isEmailgood = false;
    emailError = document.getElementById('Email-err');
    let emailValue = emailInput.value.trim();
    let emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,4}$/;

    if (!emailReg.test(emailValue)) {
        emailError.textContent = 'Некорректный e-mail адрес!';
    } else {
        emailError.textContent = '';
        isEmailgood = true;
    }
});

// Phone

let telInput = document.getElementById('phone1');
telInput.addEventListener('keyup', function (event) {
    isPhonegood = false;
    let telError = document.getElementById('phone-err');
    let telValue = telInput.value.trim();
    let telReg = /^((\+7|7|8)+([0-9]){10})$/;

    if (!telReg.test(telValue)) {
        telError.textContent = 'Введите корректный номер телефона!';
    } else {
        telError.textContent = '';
        isPhonegood = true;
    }
});

// Password

let passwordInput = document.getElementById('Password');
passwordInput.addEventListener('keyup', function (event) {
    isPasswordgood = false;
    let passwordError = document.getElementById('Password-err');
    let passwordValue = passwordInput.value.trim();
    let passLength = passwordValue.length;
    let passDown = /[a-zа-я]/.test(passwordValue);
    let passUp = /[A-ZА-Я]/.test(passwordValue);
    let passSpec = /[!"#$%&'()*+,\-.\/:;<=>?@[\\\]^_`{|}~]/.test(passwordValue);
    let passDigit = /[0-9]/.test(passwordValue);
    if (!passUp) {
        passwordError.textContent = 'Как минимум одна заглавная буква!';
    }
    else if (!passDown) {
        passwordError.textContent = 'Как минимум одна строчная буква!';
    }
    else if (!passSpec) {
        passwordError.textContent = 'Как минимум один специальный символ!';
    }
    else if (!passDigit) {
        passwordError.textContent = 'Как минимум одна цифра!';
    }
    else if (passLength < 8) {
        passwordError.textContent = 'Минимум 8 символов!';
    }
    else if (passLength > 128) {
        passwordError.textContent = 'Максимум 128 символов!';
    }
    else {
        passwordError.textContent = '';
        isPasswordgood = true;
    }
});

// ConfirmPassword

let confirmPasswordInput = document.getElementById('rPassword');
confirmPasswordInput.addEventListener('keyup', function (event) {
    isConfirmgood = false;
    let passwordValue = passwordInput.value.trim();
    let confirmPasswordInput = document.getElementById('rPassword');
    let confirmPasswordValue = confirmPasswordInput.value;
    let confirmPasswordError = document.getElementById('rPassword-err');
    if (passwordValue !== confirmPasswordValue) {
        confirmPasswordError.textContent = 'Пароли не совпадают!';
    }
    else {
        confirmPasswordError.textContent = '';
        isConfirmgood = true;
    }
});

// Date

let dateInput = document.getElementById('DR');
dateInput.addEventListener('input', function (event) {
    isDategood = false;
    let dateValue = new Date(dateInput.value);
    let dateError = document.getElementById('DR-err');
    let currentDate = new Date();
    let ageDifference = currentDate.getFullYear() - dateValue.getFullYear();
    if (ageDifference <= 14 || ageDifference >= 100) {
        dateError.textContent = 'Не соответствует! (От 14 до 100 лет)';
    } else {
        dateError.textContent = '';
        isDategood = true;
    }
});

document.getElementById('numten').addEventListener('submit', function (event) {
    event.preventDefault();

    let errors = 0;
    if (isFIOgood == false) {
        errors += 1;
    }

    if (isLogingood == false) {
        errors += 1;
    }

    if (isEmailgood == false) {
        errors += 1;
    }

    if (isPhonegood == false) {
        errors += 1;
    }

    if (isPasswordgood == false) {
        errors += 1;
    }

    if (isConfirmgood == false) {
        errors += 1;
    }

    if (isDategood == false) {
        errors += 1;
    }
    if (fioInput.value=='' || LoginInput.value=='' || emailInput.value=='' || telInput.value==''
    || passwordInput.value=='' || confirmPasswordInput.value == ''|| dateInput.value==''){
        alert('Не все обязательные поля заполнены!');
    }
    if (errors == 0) {
        alert('Вы успешно зарегистрированы');
        fioInput.value = "";
        LoginInput.value = "";
        telInput.value = "";
        emailInput.value = "";
        passwordInput.value = "";
        confirmPasswordInput.value = "";
        let drInput = document.getElementById('DR');
        let facInput = document.getElementById('fac');
        let kafInput = document.getElementById('kaf');
        drInput.value = '';
        facInput.selectedIndex = -1;
        kafInput.selectedIndex = -1;
    }

});
