function calcularAutonomiaElevador(energia, consumoPorHora) {
    const energiaDeReserva = 15;
    if (energia <= energiaDeReserva) {
        return 0;
    }

    return Math.floor((energia - energiaDeReserva) / consumoPorHora);
}

module.exports = { calcularAutonomiaElevador };
