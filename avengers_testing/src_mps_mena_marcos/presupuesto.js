function calcularPresupuestoRestante(presupuestoInicial, cantidadReparaciones, costoPorReparacion) {
    const costoTotal = cantidadReparaciones * costoPorReparacion;
    return presupuestoInicial - costoTotal;
}

module.exports = calcularPresupuestoRestante;
