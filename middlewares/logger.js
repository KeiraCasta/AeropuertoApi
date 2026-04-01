const logger = (req, res, next) => {
    const fecha = new Date().toLocaleString();
    console.log(`[${fecha}] Solicitud ${req.method} a la ruta: ${req.url}`);
    next(); // ¡Importante! Sin esto, la página se queda "pensando"
};

module.exports = logger;