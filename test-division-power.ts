import { test } from 'node:test';
import { strictEqual } from 'node:assert';
import { divide } from './divide.ts';
import { power } from './power.ts';

test('Дробный результат деления', () => {
    strictEqual(divide(7, 2), 3.5);
});

test('Деление на ноль', () => {
    strictEqual(divide(7, 0), 'На ноль делить нельзя');
});

test('Возведение в степень', () => {
    strictEqual(power(2, 3), 8);
    strictEqual(power(5, 0), 1);
});
