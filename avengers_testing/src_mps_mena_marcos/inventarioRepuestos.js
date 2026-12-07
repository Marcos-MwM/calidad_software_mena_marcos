function agregarRepuestos(inventarioActual, repuestosRecibidos) {
    const capacidadMaxima = 100;
    return Math.min(inventarioActual + repuestosRecibidos, capacidadMaxima);
}

module.exports = agregarRepuestos;
