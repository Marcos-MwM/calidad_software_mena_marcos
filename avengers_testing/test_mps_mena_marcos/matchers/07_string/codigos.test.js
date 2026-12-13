const {
    generarCodigoProducto,
    transferirCombustible
} = require('../../../src_mps_mena_marcos/matchers/07_string/codigos');

describe('Codigos de refacciones', () => {
    test('Genera un codigo con categoria en mayusculas y numero de cuatro digitos', () => {
        const codigo = generarCodigoProducto('motor', 'bomba-agua', 7);

        expect(codigo).toBe('MEC-MOTOR-bomba-agua-0007');
    });

    test('Conserva numeros de inventario que ya superan cuatro digitos', () => {
        const codigo = generarCodigoProducto('filtros', 'aceite', 12345);

        expect(codigo).toBe('MEC-FILTROS-aceite-12345');
    });
});

describe('Transferencia de combustible entre vehiculos', () => {
    test('Descuenta el combustible del vehiculo de servicio y lo asigna al de reserva', () => {
        const resultado = transferirCombustible(120, 35, 40);

        expect(resultado).toEqual({
            energiaOrigen: 80,
            energiaDestino: 75
        });
    });

    test('Rechaza la transferencia si el tanque de origen no alcanza', () => {
        expect(() => transferirCombustible(20, 30, 40))
            .toThrow('Energia insuficiente');
    });

    test('Rechaza cantidades nulas o negativas', () => {
        expect(() => transferirCombustible(80, 20, 0))
            .toThrow('LA CANTIDA ES INVALIDA');
        expect(() => transferirCombustible(80, 20, -5))
            .toThrow('LA CANTIDA ES INVALIDA');
    });

    test('Rechaza transferencias que alcanzan el limite maximo permitido', () => {
        expect(() => transferirCombustible(150, 20, 100))
            .toThrow('CANTIDAD MAXIMA HA SIDO SUPERADA');
    });
});
