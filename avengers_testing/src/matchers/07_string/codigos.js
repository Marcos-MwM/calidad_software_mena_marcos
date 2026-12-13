function generarCodigoMision (nivel,numeroMision){
    const numero = String(numeroMision).padStart(4,'0');
    return `shield-${nivel.toUpperCase()}-${numero}`;
}

function transferirEnergia (energiaOrigen,energiaDestino,
    cantidad
){
    if (cantidad <= 0){
        throw new Error('LA CANTIDA ES INVALIDA')
    }
    if (energiaOrigen < cantidad) {
        throw new Error('Energia insuficiente');
    }
    if (cantidad >= 100){
        throw new Error('CANTIDAD MAXIMA HA SIDO SUPERADA');
    }
    return {
        energiaOrigen: energiaOrigen - cantidad,
        energiaDestino: energiaDestino + cantidad
    }
}

module.exports = { generarCodigoMision , transferirEnergia }