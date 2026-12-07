function costoReparacion(daniosVehiculo,costoPorDanio){
    const totalPagar = daniosVehiculo * costoPorDanio; 
    return totalPagar;
}

module.exports = {costoReparacion};