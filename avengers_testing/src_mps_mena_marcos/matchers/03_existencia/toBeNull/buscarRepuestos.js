function buscarRepuestos(repuestos, nombre) {
    const repuestadoBuscado = repuestos.find(repuesto => repuesto.nombre === nombre);
    return repuestadoBuscado || null;
}

module.exports = { buscarRepuestos };
