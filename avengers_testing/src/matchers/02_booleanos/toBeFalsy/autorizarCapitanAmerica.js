function autorizarCapitanAmerica(
    energia,escudo
) {
    return energia >= 50 && escudo >= 20;
}
module.exports = {autorizarCapitanAmerica};