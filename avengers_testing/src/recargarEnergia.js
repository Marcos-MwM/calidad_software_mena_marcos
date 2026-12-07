function recargarEnergia(energiaActual, energiaRecargada) {
    const energiaMaxima = 100;
    const energiaTotal = energiaActual + energiaRecargada;
    return Math.min(energiaTotal, energiaMaxima);
}

module.exports = recargarEnergia;