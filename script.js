// Модуль 36.

// Задание 10.1

const firstNum = + prompt("Введите произвольное число:");
let firstResult = '';

if (typeof firstNum === 'number') {
    firstResult += `Введеное число - ${firstNum}\n`;
    firstResult += `Квадрат числа - ${firstNum ** 2}\n`;
    firstResult += `Куб числа - ${firstNum ** 3}\n`;
} else {
    firstResult = `Введеное пользователем значение не является числом`;
}

alert(firstResult);

// Задание 10.2

const promo = 'скидка';
const myPromo = prompt('Введите промокод:');

if (typeof myPromo !== 'string') {
    alert('Промокод не работает');
} else {
    if (promo.toUpperCase() === myPromo.toUpperCase()) {
        alert('Промокод применён');
    } else {
        alert('Промокод не работает');
    }
}

// Задание 10.3 и 10.4

const firstName = prompt('Введите имя:');
const firstYear = + prompt('Введите год рождения:');

if (typeof firstName === "string") {
    if (typeof firstYear === 'number') {
        const nowYear = new Date().getFullYear();
        let stringYear = '';

        if ((nowYear - firstYear) % 10 === 1) {
            stringYear = 'год';
        } else if ((nowYear - firstYear) % 10 > 4) {
            stringYear = 'лет';
        } else {
            stringYear = 'года';
        }
        alert(`${firstName}: ${nowYear - firstYear} ${stringYear}`);
    } else {
        alert('Год рождения должен быть числом')
    }
} else {
    alert('Должно быть введено имя!');
}

// Задание 10.5

const creditAge = + prompt('Введите свой возраст:');

if (typeof creditAge === 'number') {
    let sumCredit = 0;

    if (creditAge >= 18 && creditAge <= 21) {
        sumCredit = 50000;
    } else if (creditAge >= 22 && creditAge <= 35) {
        sumCredit = 400000;
    } else if (creditAge >= 36 && creditAge <= 65) {
        sumCredit = 1000000;
    }

    if (sumCredit === 0) {
        alert('К сожалению мы не можем выдать вам кредит. Всего доброго');
    } else {
        const wantSum = + prompt(`Мы можем вам выдать максимум ${sumCredit}.\nВведите сумму кратную 1000.`);

        if (typeof wantSum === 'number') {
            let textRes = ``;

            if (wantSum % 1000 !== 0) {
                textRes += `Вы ввели значение не кратное 1000. `;
            }
            textRes += `Мы можем выдать ${wantSum - wantSum % 1000}`;
            alert(textRes);
        } else {
            alert('Видимо вам кредит не нужен. Всего доброго!');
        }
    }

} else {
    alert('Видимо вам кредит не нужен. Всего доброго!');
}


// Модуль 37.

// Задание 6.1

const exampleOne = 'Довод';
const exampleTwo = 'Сантимент';

let examples = [exampleOne, exampleTwo];

for (let example of examples) {
    let isPolindrom = true;
    let i = 0;
    let j = example.length - 1;

    while (j > i) {
        if (example[i].toUpperCase() !== example[j].toUpperCase()) {
            isPolindrom = false;
            break;
        }

        i += 1;
        j -= 1;
    }

    if (isPolindrom) {
        console.log(`Слово "${example}" является полиндромом`);
    } else {
        console.log(`Слово "${example}" не является полиндромом`);
    }
}

// Задание 6.2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ];

const mySet = new Set(arr);
const newArr = Array.from(mySet);
console.log(newArr);

// Задание 6.3

const num = + prompt('Введите произвольное целое число:');
let resArray = [];

if (typeof num === 'number') {
    for (i = 0; i <= num; i += 1) {
        resArray.push(i);
    }
} else {
    resArray.push(0);
}
console.log(resArray);


// Задание 6.4

// Первый вариант
let number = 1;
for (i = 0; i < 3; i += 1) {
    let result = '';

    for (j = 0; j < 3; j += 1) {
        if (number % 2 === 0) {
            result += '0';
        } else {
            result += 'X';
        }

        if (j < 2) {
            result += ' ';
        }
        number += 1;
    }
    console.log(result);
}

// Второй вариант
let numberTwo = 1;
let resultTwo = '';
for (n = 0; n < 9; n += 1) {
    if (numberTwo % 2 === 0) {
        resultTwo += '0';
    } else {
        resultTwo += 'X';
    }

    if (numberTwo % 3 !== 0) {
        resultTwo += ' ';
    } else {
        resultTwo += '\n';
    }

    numberTwo += 1;
}
console.log(resultTwo);

// Задание 6.5

const obj = {
        some: 'some',
        dom: 'text',
        arr: [1, 2, 3, 4, 5],
        tom: 'there'
    };

let arrValues = new Array();
for (let value of Object.values(obj)) {
    if (Array.isArray(value)) {
        for (let val of value) {
            arrValues.push(val);
        }
        } else {
        arrValues.push(value);
    }
}
console.log(arrValues);













