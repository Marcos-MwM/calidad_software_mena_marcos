const { buscarRepuestos } = require('../../../../src_mps_mena_marcos/matchers/03_existencia/not_ToBeNull/buscarRepuestos');

describe('Buscar repuestos', () => {
    test('Si exixte en la lista', () => {
        const lista = [
            {nombre:"motor",precio:120},
            {nombre:"bateria",precio:45}];
        const abuscar= "motor"
        const repuestos = buscarRepuestos(lista,abuscar);
        expect(repuestos).not.toBeNull();
    });
});