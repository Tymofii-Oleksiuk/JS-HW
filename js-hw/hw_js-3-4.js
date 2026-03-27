let field1 = "ghtvd";
let field2 = "";

if (field1 && field2) {
    console.log("Обидва поля заповнені");
} else {
    console.log("Не всі поля заповнені");
}

let num1 = 5;
let num2 = 6;
let sum = num1 + num2;
if (sum > 10) {
    console.log("Сума більша за 10");
} else {
    console.log("Сума менша або дорівнює 10");
}

let text = "I love JavaScript programming";
if (text.includes("JavaScript")) {
    console.log("Текст містить слово JavaScript");
} else {
    console.log("Текст не містить слово JavaScript");
}

let number = 15;
if (number > 10 && number < 20) {
    console.log("Число входить в діапазон від 10 до 20");
} else {
    console.log("Число не входить в діапазон від 10 до 20");
}

let name = "John";
let email = "john@example.com";
let password = "password123";
if (name.length >= 3 && email.includes('@') && email.indexOf('@') < email.indexOf('.', email.indexOf('@')) && password.length >= 6) {
    console.log("Перенаправлення на іншу сторінку");
} else {
    console.log("Помилка: неправильне заповнення");
}

