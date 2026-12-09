const calcularPoderMjolnir = require('../../../src/matchers/04_numericos/obtenerEnergia').calcularPoderMjolnir;
describe(`Prueba de poder de Mjolnir`, () => {
    test(`Prueba mayor que`, () => {
        const resultado = calcularPoderMjolnir(100, 4, true);
        expect(resultado).toBeGreaterThan(100);
        expect(resultado).toBeGreaterThanOrEqual(100);
    });
    test(`Prueba menor que`, () => {
        const resultado = calcularPoderMjolnir(20, 5, true);
        expect(resultado).toBeLessThan(200);
        expect(resultado).toBeLessThanOrEqual(200);
    });
});
const calcularProductoEnergia = require('../../../src/matchers/04_numericos/obtenerEnergia').calcularProductoEnergia;
describe(`Prueba de producto de energia`, () => {
    test(`cerca de un valor`, () => {
        const resultado = calcularProductoEnergia(10, 5);
        expect(resultado).toBeCloseTo(50, 0);
    });
});

const procesarLecturaEnergia = require('../../../src/matchers/04_numericos/obtenerEnergia').procesarLecturaEnergia;
describe(`Prueba de lectura de energia`, () => {
    test(`lectura de energia`, () => {
        const resultado = procesarLecturaEnergia("20.5");
        expect(resultado).toBe(20.5);
    })
    test(`Recibir nan`, () => {
        const resultado = procesarLecturaEnergia("abc");
        expect(resultado).toBeNaN();
    })
});