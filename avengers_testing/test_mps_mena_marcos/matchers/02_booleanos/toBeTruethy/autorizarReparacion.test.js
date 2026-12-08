const { autorizarReparacion } = require('../../../../src_mps_mena_marcos/matchers/02_booleanos/toBeTruethy/autorizarReparacion');

describe('Autorizacion de reparaciones', () => {
    test('autorizar una reparacion con presupuesto y sin fallas criticas', () => {
        expect(autorizarReparacion(150, 30, false)).toBeTruthy();
    });

    test('no autorizar una reparacion con una falla critica', () => {
        expect(autorizarReparacion(150, 30, true)).toBeFalsy();
    });
});
