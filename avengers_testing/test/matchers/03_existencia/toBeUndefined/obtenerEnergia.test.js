const {obtenerEnergia} = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia');
describe(`Obtener energia de heroes`, () => {
    test(`obtener energia de hulk`, () => {
        const heroes = [
            {nombre: 'Ironman', enegia: 100},
            {nombre: 'Hulk', enegia: 200},
            {nombre: 'Thor', enegia: 150}
        ];
        const nombres = 'thanos';
        const resultado = obtenerEnergia(heroes, nombres);
        expect(resultado).toBeUndefined();
    });
    test(`obtener energia de Thor`, () => {
        const heroes = [
            {nombre: 'Ironman', enegia: 100},
            {nombre: 'Hulk', enegia: 200},
            {nombre: 'Thor', enegia: 150}
        ];
        const nombres = 'Thor';
        const resultado = obtenerEnergia(heroes, nombres);
        expect(resultado).toBeDefined();
    })
});
