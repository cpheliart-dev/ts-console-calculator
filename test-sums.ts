import { test } from 'node:test';
import { strictEqual } from 'node:assert';
import { add } from './add.ts';
import { subtract } from './subtract.ts';

test('Сложение чисел с разными знаками', () => {
    strictEqual(add(-3, 5), 2);
});

test('Вычитание с отрицательным результатом', () => {
    strictEqual(subtract(3, 8), -5);
});
