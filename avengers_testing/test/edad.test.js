const calcularEdad = require('../src/edad');
test('calcularEdad', () => {
    const result = calcularEdad(1990, 2023);
    expect(result).toBe(33);
});