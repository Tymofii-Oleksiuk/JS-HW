// const add = (a, b) => a + b;

// const sum = (arr) => {
//   let a = 0;
//   for (let item of arr) {
//     a += item;
//   }
//   return a;
// };

// console.log(sum([1,2,3,4,5,6]))

// function squaredArr(arr, callBack) {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callBack(item));
//   }

//   return newArr;
// }

// function square(x) {
//   return x * x;
// }

// console.log(squaredArr([1, 2, 3, 4, 5, 6], square));

// function progress(text, callBack) {
//   return callBack(text);
// }
// function transform(str) {
//   return str.toUpperCase();
// }
// console.log(progress("Hello world", transform));

// const emojis = ["😀", "🚀", "🔥", "🐱", "🌈", "🍕"];

// function transformedStr(text, callBack) {
//   callBack(text);
// }

// function addEmojis(x) {
//   for (let item of emojis) {
//     console.log(x + item);
//   }
// }
// console.log(transformedStr("emojies", addEmojis));

// const fn = (...args) => args;
// console.log(1,2,3,4,5)

// const myNewArrowFunction = (...arr) => {
//   console.log(arr);
// };

// myNewArrowFunction(1, 2, 3);
// myNewArrowFunction(100, 200, 300, 400, 500);
// myNewArrowFunction("Js", "Python", "Java", "PHP", "C++");

// const hello1 = () => {
//   return "Hello Js";
// };
// console.log(hello1());

// const mul = (n, m) => {
//   console.log(`Добуток ${m * n}`);
//   console.log(`Сума ${n + m}`);
//   console.log(`Різниця ${n - m}`);
// };

// console.log(mul(10, 5));

// const processNumbers = (arr, callback) => {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(item))
//   }
//   return newArr
// };

// const addFive = (x) => {
//   return 5 + x
// };

// console.log(processNumbers([1,2,3,4,5,6,7], addFive));

// const processNumbers = (arr, callback) => {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(item));
//   }
//   return newArr;
// };

// const addFive = (x) => {
//   return 2 * x;
// };

// console.log(processNumbers([1, 2, 3, 4, 5, 6, 7], addFive));

// const calculate = (a, b, cb) => cb(a, b);
// console.log(calculate(3, 4, (a, b) => a + b));

// function checkAge(age, callback) {
//   return callback(age);
// }
// function cb(age) {
//   if (age => 18) {
//     console.log("Доступ дозволено");
//   } else {
//     console.log("Відмовленно в доступ");
//   }
// }
// checkAge(1, cb);

// function repeatMessage(message, times, callback) {}
// for (let i = 0; i < times; i++) {
//   callback(message);
// }
// repeatMessage("hi", 3, (message) => console.log(message));

// const generateArr = (size, cb) => {
//   let newArrr = [];
//   for (let i = 0; i < size; i++) {
//     newArrr.push(cb(i));
//   }
//   return newArr
// };

// console.log(generateArr(10, (item) => item * 3));

// const processNumber = (number, callback1, callback2) => {
//   return callback2(callback1(number));
// };

// const double = (num) => num * 2;
// const addTen = (num) => num + 10;

// console.log(processNumber(5, double, addTen));

const countIf = (arr, cb) => {
  let count = 0;
  for (let item of arr) {
    if (cb(item)) {
      count++;
    }
  }
  return count;
};

const isPositive = (num) => num > 0;

console.log(countIf([-3, 4, -1, 7, 2], isPositive));
