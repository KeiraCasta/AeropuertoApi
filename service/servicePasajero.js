const modelPasajero = require('../model/modelPasajero');

const servicePasajero = {
    getPasajeros: async () => {
        const pasajeros = await modelPasajero.getPasajeros();
        return pasajeros;
    },
    getPasajeroById: async (id) => {
        const pasajero = await modelPasajero.getPasajeroById(id);
        return pasajero;
    },
    insertPasajero: async (data) => {
        // REGLA 1: El nombre no puede estar vacío
        if (!data.nombre || data.nombre.trim().length < 3) {
            throw new Error("El nombre del pasajero debe tener al menos 3 caracteres.");
        }

        // REGLA 2: Validación de edad (ejemplo: no pueden viajar solos menores de 18)
        if (data.edad < 0 || data.edad > 120) {
            throw new Error("La edad ingresada no es válida.");
        }
        const result = await modelPasajero.insertPasajero(data);
        return result;
    },
    updatePasajero: async (id, data) => {
        const result = await modelPasajero.updatePasajero(id, data);
        return result;
    },
    patchNombre: async (id, nombre) => {

        const tieneNumeros = /\d/.test(nombre);
        if (tieneNumeros) {
            throw new Error("El nombre del pasajero no puede contener números.");
        }
        const result = await modelPasajero.patchNombre(id, nombre);
        return result;
    },
    deletePasajero: async (id) => {

        // REGLA: Imagina que no puedes borrar pasajeros que tienen vuelos activos 
        // (Ahorita podrías simularlo con una lista de IDs prohibidos o simplemente una condición)
        if (id === 1) { 
            throw new Error("No se puede eliminar al pasajero administrador del sistema.");
        }
        const result = await modelPasajero.deletePasajero(id);
        return result;
    },
    getVisaList: async () => {
        const pasajeros = await modelPasajero.getPasajerosConVisa();
        return pasajeros;
    }
};

module.exports = servicePasajero;