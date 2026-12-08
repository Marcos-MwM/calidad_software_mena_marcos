const { calcularAutonomiaElevador } = require('../../../../src_mps_mena_marcos/matchers/01_igualdad/toBe/calcularAutonomiaElevador');

describe('Autonomia del elevador del taller', () => {
    test('calcular horas de operacion disponibles', () => {
        expect(calcularAutonomiaElevador(100, 5)).toBe(17);
    });

    test('no operar por debajo de la energia de reserva', () => {
        expect(calcularAutonomiaElevador(15, 5)).toBe(0);
    });
});
