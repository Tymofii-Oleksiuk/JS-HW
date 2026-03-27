// // function declaration - оголошення функції
// add(5, 15);

// function add(a, b) {
//   let sum = a + b;
//   console.log(sum);
// }
// add(10, 25);

// function expresion - функціональний вираз

// const add = function add(a, b) {
//   let sum = a + b;
//   return sum;
// };

// console.log(add(5, 15))
// console.log(add(10, 25))

// const fnA = function() {
//     console.log('Почала виконуватися [fnA]');
//     fnB();
//     console.log('Продовжила виконуватися [fnA] після виходу з [fnB]');
//   };
//   const fnB = function() {
//     console.log('Виконується [fnB]');
//   };
//   console.log('Почав виконання [main]');
//   fnA();
//   console.log('Продовжив виконуватися [main] після виходу з [fnA]');

// function message(name, director, rating = "5") {
//   return `фільм: ${name}, режисер: ${director}, оцінка: ${rating}`;
// }

// console.log(message("Титанік", "Джуймс Камерон"));
// console.log(message("Титанік", undefined, "10"));

// function account(amount, balance) {
//   let message = "";
//   if (amount === 0) {
//     message = "Сума має бути більше 0";
//   } else if (amount > balance) {
//     message = "недостатньо грошей на рахунку";
//   } else if (amount <= balance) {
//     message = `операція пройшла успішно твій баланс становить ${balance-amount}`;
//   }

//   return message
// }

// console.log(account(1000, 500));
// console.log(account(500, 1000));
// console.log(account(0, 500));

function changeCase (text) {
    let result = '';
    for (let symbol of text) {
        if (symbol === symbol.toUpperCase()) {
            result += symbol.toLowerCase();
        } else {
            result += symbol.toUpperCase();
        }
    }
    return result;
}

console.log(changeCase('qweRTY')); // QWErty
console.log(changeCase('mAnGo')); // MaNgO
console.log(changeCase('AjAx')); // aJaX