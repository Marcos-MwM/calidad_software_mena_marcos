function calcularAutonomiavuelos(energia, consumoPorMinuto) {
    const reserva=15;
    if (energia <= reserva) {
        return 0;
    }
    const energiaUtilizable = energia - reserva;
    return Math.floor(energiaUtilizable / consumoPorMinuto);
}
module.exports = {calcularAutonomiavuelos};