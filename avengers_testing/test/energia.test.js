const  calcularEnergiaRestante = require('../src/energia');
test('calcularEnergiaRestante', () => {
    const result = calcularEnergiaRestante(100, 5, 10);
    expect(result).toBe(50);
});


test('Calcular energia',() => {
    const resultado = calcularEnergiaRestante(120,10,2);
    expect(resultado).toBe(100)
})

