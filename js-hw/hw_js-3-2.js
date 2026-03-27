let celsius = 20;
let fahrenheit = (celsius * 9) / 5 + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);

let daysInMonth = 30;

let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;
console.log("днів у місяці =", daysInMonth);
console.log("годин у місяці =", hoursInMonth);
console.log("хвилин у місяці =", minutesInMonth);

let health = 100;
let energy = 50;
energy -= 10;
console.log("здоров'я =", health);
console.log("енергія =", energy);

let totalPrice = 200;
let discount = 0.10;
let discountedPrice = totalPrice * (1 - discount);
console.log('ціна після знижки =', discountedPrice);

const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber);
console.log('result =', roundedDown);

const floatString = "45.67";
const parsedFloat = parseFloat(floatString);
console.log('parsedFloat =', parsedFloat);

const intString = "123";
const parsedInt = parseInt(intString, 10);
console.log('parsedInt =', parsedInt);

let number = 26;
let sqrtNumber = Math.sqrt(number);
console.log('sqrtNumber =', sqrtNumber);

const integer = 42;
const stringNumber = "256";

const convertedInt = parseInt(stringNumber, 10);
console.log('convertedInt =', convertedInt);

const convertedString = integer.toString();
console.log('convertedString =', convertedString); 