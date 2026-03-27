// const arr = [];

// const students = ["Olexandra", "Nikolai", "Eldar", "Tymofii"];

// console.log(typeof students);
// console.log(students[3]);
// console.log(students[0]);
// console.log(students.length);

// students.length = 10;
// console.log(students);
// students[0] = "Sacha";
// console.log(students);
// students[9] = "Matvii";
// console.log(students);

// for (let i = 0; i<= students.length; i++) {
//     console.log(`${i + 1} - ${students[i]}`)
// }

// const arr = [];

// for (let i = 0; i <= 9; i++) {
//   arr.push(i);
// }
// console.log(arr)

// const students = ["Olexandra", "Nikolai", "Eldar",'Nikolai' "Tymofii"];

// for (const student of students) {
//     console.log(student)
// }

// const numbers = [1, 3, 14, 18, 4, 7, 29, 6, 34];
// const numbers2 = [];
// for (const number of numbers) {
//   if (number <= 10) {
//     numbers2.push(number);
//     continue;
//   }
// }
// console.log(numbers2);

// const arr1 = [1, 5, "4", {}];
// console.log(arr[1]);
// arr[5] = "lalala";

// const cart = [54, 28, 105, 70, 92, 17, 120, 12, 25, 90];
// let total = 0;

// for (const item of cart) {
//   total += item;
// }
// console.log(total)

// for (let i = 0; i < cart.length; i++) {
//     total += cart[i];
// }

// console.log(total)

// const numbers = [1, 5, 8, 9, 12, 4, 15, 27, 30, 18, 14];
// let total = 0;

// for (const number of numbers) {
//   if (number % 2 === 0) {
//     total += number
//   }
// }
// console.log(total)

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] % 2 !== 0) {
//     total += numbers[i];
//   }
// }

// console.log(total)

// const array1 = [5, 10, 15, 20];
// const array2 = [10, 20, 30];
// let total = 0;
// // console.log(array2);
// for (let i = 0; i < array1.length; i++) {
//   total += array1[i];
// }

// for (let i = 0; i < array2.length; i++) {
//   total += array2[i];
// }

// console.log(total);

// const numbers = [23, 4, 67, 42, 52, 89, 1, 69];
// let number = Number(prompt("Ведіть число"));
// let message = "";

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] === number) {
//     message = "Таке число є";
//     break;
//   }

//   message = "Такого числа нема";
// }

// console.log(message)

// const reverseNumber = [];

// for (let i = numbers.length - 1; i >= 0; i--) {
//   reverseNumber.push(numbers[i]);
// }

// console.log(reverseNumber);

// const password = "12344321";
// let attempt = 3;

// for (let i = 1; i <= attempt; i++) {
//   const inputPassword = prompt("Ведіть пароль");
//   if (inputPassword === password) {
//     console.log("Пароль правильний");
//     break;
//   }
//   if (i === attempt) {
//     console.log("Забагато спроб");
//   }
// }

// const numbers = [5, 7, 5, 3, 7, 5];

// let numbers5 = 0;

// for (let number of numbers) {
//   if (number === 5) {
//     numbers5 = numbers5 + 1;
//   }
// }
// console.log(numbers5);


// Чи всі числа додатні?
const numbers = [5, 12, 8, -3, 15];
let hasNegative = false
for (let number of numbers) {
  if (number <= -1) {
    console.log('Є від’ємні числа')
    break
  } else {
    console.log('Всі числа додатні')
  }
}
// Перевір, чи є хоча б одне від’ємне число.
//  Якщо є -
// Є від’ємні числа

// Якщо немає -
// Всі числа додатні

// використай логіку прапорця 
