const calcularPresupuestoRestante = require('../src_mps_mena_marcos/presupuesto');

test('calcular presupuesto restante despues de las reparaciones', () => {
    expect(calcularPresupuestoRestante(1000, 5, 100)).toBe(500);
});

test('calcular presupuesto restante para una reparacion', () => {
    expect(calcularPresupuestoRestante(1200, 10, 20)).toBe(1000);
});
