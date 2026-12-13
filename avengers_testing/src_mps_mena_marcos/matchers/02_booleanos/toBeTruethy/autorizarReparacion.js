function autorizarReparacion(presupuestoDisponible, nivelUrgencia, fallaCritica) {
    return presupuestoDisponible >= 50 && nivelUrgencia >= 20 && !fallaCritica;
}

module.exports = { autorizarReparacion };
