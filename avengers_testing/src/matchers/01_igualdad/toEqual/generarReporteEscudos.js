function generarReporteEscudos(
    danioInicial,
    porcentajeAbsorcion)
    {
        const danioAbsorbido = danioInicial * (porcentajeAbsorcion / 100);
        const danioFinal = danioInicial - danioAbsorbido;
        return {
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido,
            danioFinal
        };
    }

module.exports = {generarReporteEscudos};