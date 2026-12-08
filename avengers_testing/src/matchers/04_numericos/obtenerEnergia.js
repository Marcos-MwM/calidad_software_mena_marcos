function calcularPoderMjolnir(energia, cantidadDeRayos, hayTormenta
) {
    let poder= energia + cantidadDeRayos * 1.23;
    if (hayTormenta) {
        poder *= 1.5;
    }
    return poder;
}
module.exports = { calcularPoderMjolnir };