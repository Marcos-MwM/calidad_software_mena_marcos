const {generarReporteEscudos} = require('../../../../src/matchers/01_igualdad/toEqual/generarReporteEscudos');
describe(`Reporte de escudos`, () => {
    test(`Generar reporte de escudos con 100 de daño inicial y 50% de absorción`, () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 50;
        
        const resultado = generarReporteEscudos(danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido: 50,
            danioFinal: 50
        });

    });
});