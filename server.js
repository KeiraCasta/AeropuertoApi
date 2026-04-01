// Importar la configuración de express desde app.js
const app = require('./app');
// Importar variables de entorno (puerto)
require('dotenv').config();

const PORT = process.env.PORT || 3000;

// Punto de entrada: Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});