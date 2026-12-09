function obtenerHeroesDisponibles(heroes) {
    return heroes
        .filter(heroe => heroe.energia >= 50 && !heroe.ocupado)
        .map(heroe => heroe.nombre);
}



function obtenerObjetosDisponibles(heroes){
    return heroes.filter(heroe => heroe.energia >= 50 && !heroe.ocupado)
}
module.exports = { obtenerHeroesDisponibles,obtenerObjetosDisponibles };