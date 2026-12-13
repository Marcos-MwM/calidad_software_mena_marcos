const {
    calcularProductoSinIva,
    leerPrecioString
} = require('../../../src_mps_mena_marcos/matchers/04_numericos/precioProductos');

describe('Matchers numericos para precios de mecanica', () => {
    test('El precio del repuesto importado supera el precio base', () => {
        const precio = calcularProductoSinIva(100, 1.2);

        expect(precio).toBeGreaterThan(100);
        expect(precio).toBeGreaterThanOrEqual(120);
    });

    test('El precio calculado queda por debajo del limite del presupuesto', () => {
        const precio = calcularProductoSinIva(100, 0.8);

        expect(precio).toBeLessThan(100);
        expect(precio).toBeLessThanOrEqual(80);
    });

    test('El precio calculado se aproxima al costo esperado de la pieza', () => {
        const precio = calcularProductoSinIva(10.01, 1.5);

        expect(precio).toBeCloseTo(15.02, 2);
    });

    test('Una lectura de precio invalida produce NaN', () => {
        const precio = leerPrecioString('precio invalido');

        expect(precio).toBeNaN();
    });
});