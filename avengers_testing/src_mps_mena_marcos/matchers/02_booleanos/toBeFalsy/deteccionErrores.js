function deteccionErrores(bateria, eficiencia) {
    return bateria < 0 || bateria > 100 || eficiencia < 0 || eficiencia > 100;
}

module.exports = { deteccionErrores };