function costoCombustibleTotal(
    cantidad,costo,requerido
){
    const resultadoSubTotal = cantidad * costo;
    const total = resultadoSubTotal + (resultadoSubTotal * requerido);
    return total 
}



module.exports = costoCombustibleTotal;