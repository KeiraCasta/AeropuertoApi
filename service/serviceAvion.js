const modelAvion = require('../model/modelAvion');

const serviceAvion = {
    getAviones: async () => {
        const aviones = await modelAvion.getAviones();
        return aviones;
    },
    getAvionById: async (id) => {
        const avion = await modelAvion.getAvionById(id);
        return avion;
    },
    insertAvion: async (data) => {

        if (data.capacidad < 1) {
            throw new Error("El avión debe tener al menos un asiento.");
        }
        // Regla 2: Que el modelo no venga vacío
        if (!data.modelo || data.modelo.trim() === "") {
            throw new Error("El modelo del avión es obligatorio.");
        }
        const result = await modelAvion.insertAvion(data);
        return result;
    },
    updateAvion: async (id, data) => {
        const result = await modelAvion.updateAvion(id, data);
        return result;
    },
    patchCapacidad: async (id, capacidad) => {
        const result = await modelAvion.patchCapacidad(id, capacidad);
        return result;
    },
    deleteAvion: async (id) => {
        const result = await modelAvion.deleteAvion(id);
        return result;
    },
    getAvionesGrandes: async () => {
        const aviones = await modelAvion.getAvionesGrandes();
        return aviones;
    }
};

module.exports = serviceAvion;