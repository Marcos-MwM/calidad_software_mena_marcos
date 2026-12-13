function calcularPreciosRepuestos(precioInicial,importado,escases){
    let precioFinal = precioInicial + ((precioFinal/100) * 15);
    if (escases){
        precioFinal += 25;
    }
    return precioFinal
}

function calcularProductoSinIva(precioInicial,importado){
    return precioInicial * importado
}

function leerPrecioString(precio){
    return Number(precio)
}

module.exports={
    calcularPreciosRepuestos,
    calcularProductoSinIva,
    leerPrecioString
}