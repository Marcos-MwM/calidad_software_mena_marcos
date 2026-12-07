const agregarRepuestos = require('../src_mps_mena_marcos/inventarioRepuestos');

test('agregar repuestos al inventario', () => {
    expect(agregarRepuestos(10, 30)).toBe(40);
});

test('el inventario no supera su capacidad maxima', () => {
    expect(agregarRepuestos(80, 30)).toBe(100);
});
