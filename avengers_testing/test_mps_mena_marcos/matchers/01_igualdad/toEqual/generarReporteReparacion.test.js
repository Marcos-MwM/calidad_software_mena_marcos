const { generarReporteReparacion } = require('../../../../src_mps_mena_marcos/matchers/01_igualdad/toEqual/generarReporteReparacion');

describe('Reporte de reparacion', () => {
    test('calcular la cobertura y el costo a cargo del cliente', () => {
        expect(generarReporteReparacion(1000, 50)).toEqual({
            costoInicial: 1000,
            porcentajeCobertura: 50,
            costoCubierto: 500,
            costoCliente: 500
        });
    });
});
