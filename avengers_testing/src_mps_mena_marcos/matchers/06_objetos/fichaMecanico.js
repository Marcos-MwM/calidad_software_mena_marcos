function fichaMecanica(modelo, energia) {
    return {
        modelo,
        energia,
        componentes: {
            motor: energia > 30,
            frenos: energia > 20,
            transmision: energia >= 40
        },
        estado: energia >= 50 ? 'OPERATIVO' : 'REVISION'
    };
}

module.exports = { fichaMecanica };