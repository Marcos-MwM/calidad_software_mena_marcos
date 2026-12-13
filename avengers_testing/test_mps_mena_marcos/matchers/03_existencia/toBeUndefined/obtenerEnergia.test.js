const { obtenerRepuestoPrecio } = require('../../../../src_mps_mena_marcos/matchers/03_existencia/toBeUndefined/buscarRepuestos');

describe('Obtener precio de repuestos', () => {
    const repuestos = [
        { nombre: 'motor', precio: 120 },
        { nombre: 'bateria', precio: 45 },
        { nombre: 'freno', precio: 80 }
    ];

    test('Retornar undefined cuando no existe un repuesto con ese precio', () => {
        const resultado = obtenerRepuestoPrecio(repuestos, 999);

        expect(resultado).toBeUndefined();
    });

    test('Retornar un valor definido cuando existe un repuesto con ese precio', () => {
        const resultado = obtenerRepuestoPrecio(repuestos, 45);

        expect(resultado).toBeDefined();
    });
});
