function calcularPoderMjolnir(energia, cantidadDeRayos, hayTormenta) {
    let poder= energia + cantidadDeRayos * 1.23;
    if (hayTormenta) {
        poder *= 1.5;
    }
    return poder;
}

function calcularProductoEnergia(energia, cantidadDeRayos) {
    return energia * cantidadDeRayos;
}

function procesarLecturaEnergia(lectura) {
    return Number(lectura);
}

module.exports = {
    calcularPoderMjolnir,
    calcularProductoEnergia,
    procesarLecturaEnergia
};