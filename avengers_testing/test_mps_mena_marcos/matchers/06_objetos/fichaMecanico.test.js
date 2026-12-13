const { fichaMecanica } = require('../../../src_mps_mena_marcos/matchers/06_objetos/fichaMecanico');

describe('Ficha mecanica del vehiculo', () => {
    test('Registra el modelo y el estado de cada componente en el umbral', () => {
        const ficha = fichaMecanica('Honda Civic', 30);

        expect(ficha).toHaveProperty('modelo', 'Honda Civic');
        expect(ficha).toHaveProperty('componentes.motor', false);
        expect(ficha).toHaveProperty('componentes.frenos', true);
        expect(ficha).toHaveProperty('componentes.transmision', false);
    });

    test('Un vehiculo con componentes listos aun puede requerir revision final', () => {
        const ficha = fichaMecanica('Toyota Corolla', 49);

        expect(ficha).toMatchObject({
            componentes: {
                motor: true,
                frenos: true,
                transmision: true
            },
            estado: 'REVISION'
        });
    });

    test('Marca el vehiculo operativo al alcanzar la energia requerida', () => {
        const ficha = fichaMecanica('Mazda 3', 50);

        expect(ficha).toMatchObject({
            modelo: 'Mazda 3',
            energia: 50,
            estado: 'OPERATIVO'
        });
    });
});