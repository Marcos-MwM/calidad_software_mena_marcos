function obtenerRepuestoPrecio(repuesto,precio) {
    const respuestos = repuesto.find((r) => r.precio === precio);
    return respuestos?.precio;
}

module.exports = { obtenerRepuestoPrecio };