function generarReporteReparacion(costoInicial, porcentajeCobertura) {
    const costoCubierto = costoInicial * (porcentajeCobertura / 100);
    const costoCliente = costoInicial - costoCubierto;

    return {
        costoInicial,
        porcentajeCobertura,
        costoCubierto,
        costoCliente
    };
}

module.exports = { generarReporteReparacion };
