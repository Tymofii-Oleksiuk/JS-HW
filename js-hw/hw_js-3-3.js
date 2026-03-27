let result = 5 + 5 + "5";
console.log(result);
console.log(typeof result);

let email = "jji243372@gmail.com";
let containsAt = email.includes("@");
let totalChars = email.length;
console.log("Містить @: " + containsAt);
console.log("Загальна кількість символів: " + totalChars);

let my = "My";
let name = "name";
let is = "is";
let fullName = my + " " + name + " " + is;
fullName += " Viktor";
console.log(fullName);

let userName = "Олександро";
let payment = 300;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень`);