const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ["кіт", "собака", "миша", "папуга", "хомяк"];

function countItems(array, condition) {
  let count = 0;

  for (const element of array) {
    if (condition(element)) {
      count++;
    }
  }

  return count;
}

const isEven = (num) => num % 2 === 0;
const isLarge = (num) => num > 10;
const isShort = (word) => word.length <= 3;

console.log("Парних чисел:", countItems(numbers, isEven));
console.log("Чисел більше 10:", countItems(numbers, isLarge));
console.log("Коротких слів:", countItems(words, isShort));

const calculate = (a, b, operation) => {
  return operation(a, b);
};

const add = (a, b) => a + b;

const minus = (a, b) => a - b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
  return a / b;
};

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, minus));
console.log(calculate(10, 5, multiply));
console.log(calculate(10, 5, divide));


const sayHello = (i) => `Привіт! Це повідомлення №${i + 1}`;
const squareMessage = (i) => `Квадрат числа ${i} дорівнює ${i * i}`;
const fancyMessage = (i) => `Повідомлення ${i + 1}`;

function repeatMessage(times, messageCreator) {
  for (let i = 0; i < times; i++) {
    console.log(messageCreator(i));
  }
}
repeatMessage(5, sayHello);
repeatMessage(1, squareMessage);
repeatMessage(2, fancyMessage);




const movies = [
  "Пірати Карибського моря",
  "Інтерстеллар",
  "Гаррі Поттер",
  "Титанік",
  "Матриця"
];

function processMovies(movies, action) {
  for (let i = 0; i < movies.length; i++) {
    action(movies[i], i);
  }
}

const printMovie = (movie, index) => {
  console.log(`${index + 1}. ${movie}`);
};


const movieLength = (movie, index) => {
  console.log(`Назва фільму "${movie}" має ${movie.length} символів`);
};

const shoutMovie = (movie, index) => {
  console.log(`Фільм: ${movie.toUpperCase()}!`);
};

console.log("=== Перший варіант ===");
processMovies(movies, printMovie);

console.log("\n=== Другий варіант ===");
processMovies(movies, movieLength);

console.log("\n=== Третій варіант ===");
processMovies(movies, shoutMovie);