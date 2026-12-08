const {registrarMisiones} = require('../../../../src/matchers/01_igualdad/toBeStrictEqual/registrarMisiones');
describe(`Registrar misiones`, () => {
    test(`Registrar una misión con nombre, dificultad y descripción`, () => {
        const nombre = 'Misión 1';
        const dificultad = 5;
        const descripcion = 'Descripción de la misión';
        const resultado = registrarMisiones(nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Misión 1',
            dificultad: 5,
            descripcion: 'Descripción de la misión',
            completada: false,
            resultado: null
        });
    });
});