import { createInterface } from 'node:readline/promises';
import { inputNumbers } from './input.ts';
import { add } from './add.ts';
import { subtract } from './subtract.ts';
import { divide } from './divide.ts';
import { power } from './power.ts';

const rl = createInterface({ input: process.stdin, output: process.stdout });
let numbers: [number, number] | undefined;

while (true) {
    console.log('1. Ввести два числа');
    console.log('2. Выполнить сложение');
    console.log('3. Выполнить вычитание');
    console.log('4. Выполнить деление');
    console.log('5. Возвести число в степень');
    console.log('0. Выход');
    const choice = (await rl.question('Ваш выбор: ')).trim();
    if (choice === '0') break;
    if (choice === '1') {
        numbers = await inputNumbers(rl);
        continue;
    }
    if (!numbers) {
        console.log('Сначала введите два числа');
        continue;
    }
    const [a, b] = numbers;
    switch (choice) {
        case '2': console.log(add(a, b)); break;
        case '3': console.log(subtract(a, b)); break;
        case '4': console.log(divide(a, b)); break;
        case '5': console.log(power(a, b)); break;
        default: console.log('Нет такого пункта');
    }
}
rl.close();
