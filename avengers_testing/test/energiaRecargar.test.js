const recargarEnergia = require('../src/recargarEnergia')

test('Recargar energia',() =>{
    const resultado = recargarEnergia(10,30);
    expect(resultado).toBe(40);
}) 

test('Recargar energia 2',() =>{
    const resultado = recargarEnergia(20,30);
    expect(resultado).toBe(50);
}) 