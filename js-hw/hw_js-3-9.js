function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}
logItems(["Mango", "Poly", "Ajax"]);

function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(" ");
  return words.length * pricePerWord;
}
console.log(calculateEngravingPrice("hello", 10));

function findLongestWord(string) {
  const words = string.split(" ");
  let longest = "";
  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}

function formatString(string) {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + "...";
  }
}

console.log(formatString("Короткий рядок"));

function checkForSpam(message) {
  const normalized = message.toLowerCase();

  return normalized.includes("spam") || normalized.includes("sale");
}
console.log(checkForSpam("Latest technology news")); // false

let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("Введіть число:");

  if (input === null) {
    break;
  }
  const value = Number(input);

  if (isNaN(value)) {
    alert("Було введено не число, попробуйте ще раз");
    continue;
  }

  numbers.push(value);
}

if (numbers.length > 0) {
  for (const number of numbers) {
    total += number;
  }

  console.log(`Загальна сума чисел дорівнює ${total}`);
}
