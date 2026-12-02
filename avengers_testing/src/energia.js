function calcularEnergiaRestante(energiaInicial, energiaDisparos,energiaPorDisparo) {
    const energiaTotalGastada = energiaDisparos * energiaPorDisparo;
    const energiaRestante = energiaInicial - energiaTotalGastada;
    return energiaRestante;
}

module.exports = calcularEnergiaRestante;