const { registrarOrdenServicio } = require('../../../../src_mps_mena_marcos/matchers/01_igualdad/toBeStrictEqual/registrarOrdenServicio');

describe('Registro de ordenes de servicio', () => {
    test('registrar una orden con numero, prioridad y descripcion', () => {
        expect(registrarOrdenServicio('OS-001', 5, 'Cambio de frenos')).toStrictEqual({
            numeroOrden: 'OS-001',
            prioridad: 5,
            descripcion: 'Cambio de frenos',
            completada: false,
            resultado: null
        });
    });
});
