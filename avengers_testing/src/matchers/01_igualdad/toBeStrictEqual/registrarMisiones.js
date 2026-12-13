function registrarMisiones(nombre, dificultad, descripcion) {
    return {
        nombre: nombre,
        dificultad: dificultad,
        descripcion: descripcion,
        completada: false,
        resultado: null,
    };
}

module.exports = {registrarMisiones};