const {autorizarCapitanAmerica} = require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe(`Autorizacion de capitan america`, () => {
    test(`capitan america tiene energia y escudo suficiente`, () => {
        const energia = 60;
        const escudo = 10;
        const resultado = autorizarCapitanAmerica(energia, escudo);
        expect(resultado).toBeFalsy();
    });})