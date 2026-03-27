let array1 = [5, 15, 25];
console.log("Початковий масив:", array1);
array1[1] = 10;
console.log("Масив після зміни другого елемента:", array1);

console.log("=== Завдання 2: Масив рядків, додавання ще одного рядка ===");
let array2 = ["Привіт", "світ", "JavaScript"];
console.log("Початковий масив:", array2);
array2.push("новий рядок");
console.log("Масив після додавання:", array2);

let array3 = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < array3.length; i++) {
    sum += array3[i];
}
console.log("Масив:", array3);
console.log("Сума всіх чисел:", sum);

let array4 = [2, 4, 6, 8, 10];
console.log("Елементи масиву:");
for (let i = 0; i < array4.length; i++) {
    console.log(`Індекс ${i}: ${array4[i]}`);
}


let array5 = ["кіт", "кульбит", "собака", "програма", "код"];
console.log("Вихідний масив:", array5);
console.log("Рядки з більше 5-ти символів:");
for (let i = 0; i < array5.length; i++) {
    if (array5[i].length > 5) {
        console.log(`  - ${array5[i]} (${array5[i].length} символів)`);
    }
}

let array6 = [45, 12, 89, 23, 56, 34, 78, 11, 92, 67];
console.log("Масив:", array6);
let max = array6[0];
for (let i = 1; i < array6.length; i++) {
    if (array6[i] > max) {
        max = array6[i];
    }
}
console.log("Максимальне значення:", max);

let array7 = [15, 22, 33, 44, 51, 66, 77, 88, 99, 100];
console.log("Вихідний масив:", array7);
console.log("Парні числа:");
for (let i = 0; i < array7.length; i++) {
    if (array7[i] % 2 === 0) {
        console.log(`  - ${array7[i]}`);
    }
}
