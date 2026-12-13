function obtenerEnergia(heroes,nombres) {
    const hero = heroes.find((h) => h.nombre === nombres);
    return hero?.enegia;
}

module.exports = { obtenerEnergia };