const cors = require('cors');

// Siguiendo la definición de FastAPI: "An origin is the combination of protocol, domain, and port"
const origins = [
    "http://localhost",
    "http://localhost:3001",  // Tu origen actual
    "http://127.0.0.1:3001"   // Origen alternativo común
];

const corsOptions = {
    origin: origins, // Permitimos solo nuestra lista de orígenes (Origins)
    allow_credentials: true, // Corresponde a 'allow_credentials' en FastAPI
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"], // Métodos permitidos
    allowedHeaders: ["*"], // Permitimos todas las cabeceras
    optionsSuccessStatus: 200
};

module.exports = cors(corsOptions);