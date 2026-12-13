const { obtenerHeroesDisponibles, obtenerObjetosDisponibles } = require('../../../src/matchers/05_arreglos/equipo');
describe(`Prueba obtener Heroes disponibles`, () => {
    test(`Incluye a Thor entre los heroes disponibles`, () => {
        const heroes = [
            {nombre:"Thor",energia:50,ocupado:false},
            {nombre:"Ironman",energia:23,ocupado:true},
            {nombre:"Black Widow",energia:87,ocupado:false}
        ]
        const resultado = obtenerHeroesDisponibles(heroes);
        expect(resultado).toContain("Thor");
    });
});

describe(`Prueba obtener objetos disponibles`, () => {
    test(`Incluye el objeto de Thor entre los heroes disponibles`, () => {
        const heroes = [
            {nombre:"Thor",energia:50,ocupado:false},
            {nombre:"Ironman",energia:23,ocupado:true},
            {nombre:"Black Widow",energia:87,ocupado:false}
        ]
        const resultado = obtenerObjetosDisponibles(heroes);
        expect(resultado).toContainEqual({nombre:"Thor",energia:50,ocupado:false});
    });
});
