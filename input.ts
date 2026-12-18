import type { Interface } from 'node:readline/promises';

export async function inputNumbers(rl: Interface): Promise<[number, number]> {
    while (true) {
        const a = (await rl.question('Первое число: ')).trim().replace(',', '.');
        const b = (await rl.question('Второе число: ')).trim().replace(',', '.');
        if (a && b && Number.isFinite(Number(a)) && Number.isFinite(Number(b))) {
            return [Number(a), Number(b)];
        }
        console.log('Введите два числа без букв и пустых строк');
    }
}
