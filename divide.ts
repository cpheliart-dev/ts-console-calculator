export function divide(a: number, b: number): number | string {
    if (b === 0) return 'На ноль делить нельзя';
    return a / b;
}
