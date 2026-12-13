const {calcularAutonomiavuelos} = require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelos');
describe(`Autonomia de vuelo de ironman`, () => {
    test(`calcular los minutos de autonomia`, () => {
        const energia = 100;
        const consumoPorMinuto = 5;
        const autonomia = calcularAutonomiavuelos(energia, consumoPorMinuto);
        expect(autonomia).toBe(17);
    });
    test(`calcular los minutos de autonomia con energia de reserva`, () => {
        const resultado = calcularAutonomiavuelos(20, 5);
        expect(resultado).toBe(1);
    });
});
