const modelPuerta = require('../model/modelPuerta');

const servicePuerta = {
    getPuertas: async () => {
        return await modelPuerta.getPuertas();
    },
    getPuertaById: async (id) => {
        return await modelPuerta.getPuertaById(id);
    },
    insertPuerta: async (data) => {
        // REGLA 1: La terminal debe ser una letra (A, B, C, etc.)
        if (!data.terminal || data.terminal.length !== 1) {
            throw new Error("La terminal debe ser una sola letra (Ej: A, B o C).");
        }
        // REGLA 2: El número de puerta debe ser mayor a 0
        if (!data.numero_puerta || data.numero_puerta < 1) {
            throw new Error("El número de puerta debe ser un valor positivo.");
        }
        return await modelPuerta.insertPuerta(data);
    },
    updatePuerta: async (id, data) => {
        // Validación para actualización total
        if (data.terminal && data.terminal.length !== 1) {
            throw new Error("Formato de terminal inválido.");
        }
        return await modelPuerta.updatePuerta(id, data);
    },
    patchTerminal: async (id, terminal) => {
        // REGLA: Validación específica para el cambio de terminal
        if (!terminal || terminal.length !== 1) {
            throw new Error("La nueva terminal debe ser una sola letra.");
        }
        return await modelPuerta.patchTerminal(id, terminal);
    },
    deletePuerta: async (id) => {
        // Regla de seguridad: no borrar puertas críticas
        if (id == 1) throw new Error("La Puerta 1 es de acceso restringido y no se puede eliminar.");
        
        return await modelPuerta.deletePuerta(id);
    },
    getPuertasByTerminal: async (terminal) => {
        return await modelPuerta.getPuertasByTerminal(terminal);
    }
};

module.exports = servicePuerta;