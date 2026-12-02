const costoCombustibleTotal = require("../src/costoCombustible")

test('costo total',() =>{
    const resultado = costoCombustibleTotal(10,20,0.2);
    expect(resultado).toBe(240);
})