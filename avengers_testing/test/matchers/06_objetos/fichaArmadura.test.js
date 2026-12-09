const { fichaArmadura } = require('../../../src/matchers/06_objetos/fichaArmadura');
describe(`Prueba de armaduras`, () => {
    test(`Incluye propiedes disponibles`, () => {
    const armaduras = fichaArmadura('March 7', 75);
    console.log(armaduras);
    expect(armaduras).toHaveProperty('modelo');}),
    
    test(`Incluye propiedades disponibles y valores`, () => {
    const armaduras = fichaArmadura('March 7', 75);
    console.log(armaduras);
    expect(armaduras).toMatchObject({
        estado: "OPERATIVA",
        sistemas:{
            vuelo:true
        }
    });})
})