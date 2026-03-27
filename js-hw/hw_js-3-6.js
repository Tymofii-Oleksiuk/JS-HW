let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

console.log("\n");

for (let i = 2; i <= 20; i++) {
    if (i % 2 !== 0) {
        continue;
    }
    console.log(i);
}

console.log("\n");

for (let i = 1; i <= 10; i++) {
    console.log(`7 × ${i} = ${7 * i}`);
}

console.log("\n");


let n = 15;
for (let m = 1; i <= 100; i++) {
    if (i >= n) {
        console.log(`Число ${i} більше або дорівнює ${n}. Цикл завершено.`);
        break;
    }
    console.log(i);
}

console.log("\n");

let l = 1;
while (l <= 20) {
    if (l % 3 === 0) {
        l++;
        continue;
    }
    console.log(l);
    l++;
}
