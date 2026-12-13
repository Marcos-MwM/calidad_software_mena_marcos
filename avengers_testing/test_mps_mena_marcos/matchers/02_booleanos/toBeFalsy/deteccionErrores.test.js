const { deteccionErrores } = require('../../../../src_mps_mena_marcos/matchers/02_booleanos/toBeFalsy/deteccionErrores');

describe('Función para validar datos de carros', () => {
    test('Ver si no existen errores', () => {
        const revision = deteccionErrores(20, 90);
        expect(revision).toBeFalsy();
    });

    test('Detectar cuando la batería está fuera del rango', () => {
        expect(deteccionErrores(-1, 90)).toBeTruthy();
    });

    test('Detectar cuando la eficiencia está fuera del rango', () => {
        expect(deteccionErrores(20, 101)).toBeTruthy();
    });
});