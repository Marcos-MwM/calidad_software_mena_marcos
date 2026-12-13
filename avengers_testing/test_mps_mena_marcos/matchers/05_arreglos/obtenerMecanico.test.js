const { obtenerMecanicos,obtenerMecanicosEnArray } = require('../../../src_mps_mena_marcos/matchers/05_arreglos/obtenerMecanico');
describe(`Buscar un mecánico`, () => {
    test(`Busca a Juan para un trabajo dificil y si esta disponible `, () => {
        const heroes = [
            {nombre:"Juan",calificado:80,ocupado:false},
            {nombre:"Maria",calificado:23,ocupado:true},
        ]
        const resultado = obtenerMecanicos(heroes);
        expect(resultado).toContain("Juan");
    });
});

describe(`Prueba para obtener todos la información de maria`, () => {
    test(`Toda la información de Maria`, () => {
        const heroes = [
            {nombre:"Juan",calificado:80,ocupado:false},
            {nombre:"Maria",calificado:75,ocupado:false},
        ]
        const resultado = obtenerMecanicosEnArray(heroes);
        expect(resultado).toContainEqual({nombre:"Maria",calificado:75,ocupado:false});
    });
});
