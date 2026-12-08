const { buscarArmaduras } = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmaduras');
describe(`Buscar armaduras de ironman`, () => {
    test(`buscar armadura`, () => {
        const armaduras = [
            {nombre: 'Mark I', modelo: 'MK1'},
            {nombre: 'Mark II', modelo: 'XX2'},
            {nombre: 'Mark III', modelo: 'MK3'}
        ];
        const modeloABuscar = 'MK2';
        const resultado = buscarArmaduras(armaduras, modeloABuscar);
        expect(resultado).toBeNull();
    })});