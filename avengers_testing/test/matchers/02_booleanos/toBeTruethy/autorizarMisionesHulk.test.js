const {autorizarMisionesHulk} = require('../../../../src/matchers/02_booleanos/toBeTruethy/autorizarMisionesHulk');
describe(`Autorizar misiones de Hulk`, () => {
    test(`Autorizar misión de rescate`, () => {
        const mision = 'rescate';
        const controlEmocinal = 30;
        const lesion = false;
        const energia = 150;
        const resultado = autorizarMisionesHulk(energia, controlEmocinal, lesion);
        expect(resultado).toBeTruthy();
    });
});
