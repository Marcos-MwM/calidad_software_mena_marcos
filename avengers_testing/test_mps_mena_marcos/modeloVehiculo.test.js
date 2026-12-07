const { crearModeloVehiculo } = require('../src_mps_mena_marcos/modeloVehiculo');

test('crear un modelo de vehiculo para el taller', () => {
    expect(crearModeloVehiculo('Toyota', 'Corolla', 2020)).toStrictEqual({
        marca: 'Toyota',
        modelo: 'Corolla',
        anio: 2020
    });
});