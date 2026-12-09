const { generarCodigoMision, transferirEnergia } = require('../../../src/matchers/07_string/codigos');

describe(`Prueba de códigos de misión`, () => {
    test(`Genera un código con el nivel en mayúsculas y cuatro dígitos`, () => {
        const codigo = generarCodigoMision('alto', 7);
        console.log(codigo)
        expect(codigo).toMatch(/^shield-ALTO-\d{4}$/);
    });

    describe(`Prueba de transferencia de energía`, () => {
        test(`Resta energía del origen y la suma al destino`, () => {
            const resultado = transferirEnergia(100, 50, 20);

            expect(resultado).toEqual({
                energiaOrigen: 80,
                energiaDestino: 70
            });
        
        });
        test(`Lanza un error si el origen no tiene energía suficiente`, () => {
            expect(()=>{transferirEnergia(20,30,40);}).toThrow('Energia insuficiente')
        
        });
        test('Lanza una excepción de tipo Error si la cantidad es inválida', () => {
            expect(() => transferirEnergia(100, 50, 0)).toThrow(Error);
        });
    });
});