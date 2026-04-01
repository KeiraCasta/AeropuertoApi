const modelVuelo = require('../model/modelVuelo');

const serviceVuelo = {
    getVuelos: async () => {
        return await modelVuelo.getVuelos();
    },
    getVueloById: async (id) => {
        return await modelVuelo.getVueloById(id);
    },
    insertVuelo: async (data) => {
        // REGLA 1: Lista de estados permitidos
        const estadosValidos = ['A tiempo', 'Retrasado', 'Cancelado', 'En abordaje'];
        
        if (!data.estado || !estadosValidos.includes(data.estado)) {
            throw new Error(`El estado debe ser uno de estos: ${estadosValidos.join(', ')}`);
        }

        // REGLA 2: El destino es obligatorio
        if (!data.destino || data.destino.trim() === "") {
            throw new Error("El destino del vuelo es obligatorio.");
        }

        return await modelVuelo.insertVuelo(data);
    },
    updateVuelo: async (id, data) => {
        // Validación de estado en actualización total
        const estadosValidos = ['A tiempo', 'Retrasado', 'Cancelado', 'En abordaje'];
        if (data.estado && !estadosValidos.includes(data.estado)) {
            throw new Error("Estado de vuelo no reconocido.");
        }
        return await modelVuelo.updateVuelo(id, data);
    },
    patchEstado: async (id, estado) => {
        // REGLA: Validación específica para el PATCH de estado
        const estadosValidos = ['A tiempo', 'Retrasado', 'Cancelado', 'En abordaje', 'En vuelo'];
        if (!estado || !estadosValidos.includes(estado)) {
            throw new Error("Por favor, ingresa un estado de vuelo válido.");
        }
        return await modelVuelo.patchEstado(id, estado);
    },
    deleteVuelo: async (id) => {
        // Regla: No se pueden borrar vuelos históricos (ejemplo: ID 100)
        if (id == 1) throw new Error("No se pueden eliminar registros de vuelos históricos.");
        
        return await modelVuelo.deleteVuelo(id);
    },
    getVuelosByDestino: async (destino) => {
        if (!destino) throw new Error("Debes proporcionar un destino para buscar.");
        return await modelVuelo.getVuelosByDestino(destino);
    }
};

module.exports = serviceVuelo;