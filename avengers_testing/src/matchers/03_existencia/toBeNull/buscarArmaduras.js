function buscarArmaduras(armaduras,modelo) {
    const armaduraEncontrada = armaduras.find(armadura => armadura.modelo === modelo);
    return armaduraEncontrada || null;    
}
module.exports = { buscarArmaduras };