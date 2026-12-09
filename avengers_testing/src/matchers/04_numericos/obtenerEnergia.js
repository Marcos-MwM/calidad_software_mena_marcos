function calcularPoderMjolnir(energia, cantidadDeRayos, hayTormenta
) {
    let poder= energia + cantidadDeRayos * 1.23;
    if (hayTormenta) {
        poder *= 1.5;
    }
    return poder;
}
module.exports = { calcularPoderMjolnir };

function calcularProducionEnergia(energia, cantidadDeRayos, hayTormenta) {
    let poder= energia + cantidadDeRayos * 1.23;
    if (hayTormenta) {
        poder *= 1.5;
    }
    return poder;
}
module.exports = { calcularProducionEnergia };

function procesarLecturaEnergia(lectura) {
    return number(lectura);
}
module.exports = { procesarLecturaEnergia };