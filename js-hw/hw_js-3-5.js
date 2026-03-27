let drink = "Кава";

switch (drink) {
    case "Кава":
        console.log("Ви обрали каву");
        break;
    case "Чай":
        console.log("Ви обрали чай");
        break;
    case "Сік":
        console.log("Ви обрали сік");
        break;
    default:
        console.log("Невідомий вибір");
}

let day = "понеділок";
if (day === "субота" || day === "неділя") {
    console.log("Це вихідний день");
} else {
    console.log("Це робочий день");
}

let month = 7;
if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Літо");
} else if (month >= 9 && month <= 11) {
    console.log("Осінь");
} else if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
} else {
    console.log("Невірний номер місяця");
}

let color = "червоний";
if (color === "червоний") {
    console.log("стоп");
} else if (color === "зелений") {
    console.log("йти");
} else if (color === "жовтий") {
    console.log("чекати");
} else {
    console.log("Невідомий колір");
}

let num1 = 10;
let num2 = 5;
let operator = "+";
let result;
if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    if (num2 === 0) {
        console.log("Попередження: ділення на нуль");
    } else {
        result = num1 / num2;
    }
} else {
    console.log("Невідомий оператор");
}
if (result !== undefined) {
    console.log("Результат: " + result);
}
