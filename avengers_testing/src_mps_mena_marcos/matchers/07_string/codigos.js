function generarCodigoProducto (categoriaProd,nombreProd,numeroProd){
    const numero = String(numeroProd).padStart(4,'0');
    return `MEC-${categoriaProd.toUpperCase()}-${nombreProd}-${numero}`;
}

function transferirCombustible (combustibleOrigen,combustibleDestino,
    cantidad
){

    if (cantidad <= 0){
        throw new Error('LA CANTIDA ES INVALIDA')
    }
    if (combustibleOrigen < cantidad) {
        throw new Error('ENERGÍA INSUFICIENTE');
    }
    if (cantidad >= 100){
        throw new Error('CANTIDAD MAXIMA HA SIDO SUPERADA');
    }
    return {
        energiaOrigen: combustibleOrigen - cantidad,
        energiaDestino: combustibleDestino + cantidad
    }
}

module.exports = { generarCodigoProducto , transferirCombustible }