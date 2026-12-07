const calcularAntiguedadVehiculo = require('../src_mps_mena_marcos/antiguedadVehiculo');

test('calcular antiguedad del vehiculo', () => {
    expect(calcularAntiguedadVehiculo(2010, 2025)).toBe(15);
});
