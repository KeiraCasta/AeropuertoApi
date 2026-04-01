const modelPiloto = require('../model/modelPiloto');

const servicePiloto = {
    getPilotos: async () => {
        return await modelPiloto.getPilotos();
    },
    getPilotoById: async (id) => {
        return await modelPiloto.getPilotoById(id);
    },
    insertPiloto: async (data) => {
        // REGLA 1: La licencia es obligatoria y debe tener un formato (ej. 10 dígitos)
        if (!data.licencia || data.licencia.toString().length < 5) {
            throw new Error("La licencia es obligatoria y debe ser válida (mínimo 5 caracteres).");
        }
        // REGLA 2: El nombre no puede ser solo espacios
        if (!data.nombre || data.nombre.trim() === "") {
            throw new Error("El nombre del piloto no puede estar vacío.");
        }
        return await modelPiloto.insertPiloto(data);
    },
    updatePiloto: async (id, data) => {
        // REGLA: Si se intenta actualizar la licencia, que no sea una burla
        if (data.licencia !== undefined && data.licencia.toString().length < 5) {
            throw new Error("Formato de licencia inválido para actualización.");
        }
        return await modelPiloto.updatePiloto(id, data);
    },
    patchNombre: async (id, nombre) => {
        // REGLA: El nombre no debe contener números
        if (/\d/.test(nombre)) {
            throw new Error("El nombre del piloto no debe contener números.");
        }
        return await modelPiloto.patchNombre(id, nombre);
    },
    deletePiloto: async (id) => {
        // REGLA: No puedes borrar al piloto con ID 1 (Capitán General)
        if (id == 1) {
            throw new Error("No se puede eliminar al Capitán de la Flota (ID 1).");
        }
        return await modelPiloto.deletePiloto(id);
    },
    getPilotoByLicencia: async (licencia) => {
        return await modelPiloto.getPilotoByLicencia(licencia);
    }
};

module.exports = servicePiloto;