// while(умова - true) {
//     бдок дій
// }
// while - поки (цикл з передумовою)

// let hour = 0

// while (hour===0) {
//     // hour += 1
//     console.log(hour)
// }

// let paswordd = "";
// do{
//     paswordd=prompt('Ведіть пароль')
// } while {}

// for(let i=0; i<= 18; i+=1) {
//     console.log(i)
// }

// let sum = 0;

// for (let i = 0; i <= 9; i += 1) {
//   sum += i;
// }
// console.log(sum)

// for (let i = 1; i <= 10; i += 2) {
//   console.log(i);
// }

// for (let i = 1; i <= 100; i+=2) {
//     console.log(i)
// }

// for (let k = 1; k <= 100; k += 2) {
//   if (k === 3) {
//     break;
//   }
//   console.log(k);
// }

// let age = 0;

// for (let i = 0; i <= 18; i++) {
//   age += 1;
//   console.log(age);
// }

// let number = 0;

// while (number < 5) {
//   number += 1;
//   console.log(`Число ${number}`);
// }

let sum = 0;
let average;

for (let i = 0; i <= 5; i++) {
  let grade = Number(prompt("Введи оцінку учня"));

  sum += grade;
}
average = sum / 5;
console.log(average);
if (average > 8) {
  console.log("Ти вчишся добре");
}
