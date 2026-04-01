const validator = {
    validarAvion: (req, res, next) => {
        const { modelo, capacidad } = req.body;
        // Solo falla si el campo literalmente no existe o está vacío
        if (modelo === undefined || modelo === "" || capacidad === undefined) {
            return res.status(400).json({ error: "Faltan datos del avión" });
        }
        next();
    },
    validarVuelo: (req, res, next) => {
        const { numero_vuelo, destino } = req.body;
        if (numero_vuelo === undefined || destino === undefined || destino === "") {
            return res.status(400).json({ error: "Faltan datos del vuelo" });
        }
        next();
    },
    validarPasajero: (req, res, next) => {
        const { nombre, pasaporte } = req.body;
        if (nombre === undefined || nombre === "" || pasaporte === undefined) {
            return res.status(400).json({ error: "Faltan datos del pasajero" });
        }
        next();
    }
};

module.exports = { 
    validarAvion: validator.validarAvion, 
    validarVuelo: validator.validarVuelo, 
    validarPasajero: validator.validarPasajero 
};