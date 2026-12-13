function obtenerMecanicos(mecanico) {
    return mecanico.filter(mecanico => mecanico.calificado >= 70 && !mecanico.ocupado)
    .map(mecanico => mecanico.nombre);
}

function obtenerMecanicosEnArray(mecanico) {
    return mecanico.filter(mecanico => mecanico.calificado >= 70 && !mecanico.ocupado);
}

module.exports = {obtenerMecanicos,obtenerMecanicosEnArray};