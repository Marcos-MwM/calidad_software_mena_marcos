function registrarOrdenServicio(numeroOrden, prioridad, descripcion) {
    return {
        numeroOrden,
        prioridad,
        descripcion,
        completada: false,
        resultado: null
    };
}

module.exports = { registrarOrdenServicio };
