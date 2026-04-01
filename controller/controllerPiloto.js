const servicePiloto = require('../service/servicePiloto');

const controllerPiloto = {
    getAll: async (req, res) => {
        try {
            const data = await servicePiloto.getPilotos();
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: "Error de servidor" }); }
    },
    getById: async (req, res) => {
        try {
            const data = await servicePiloto.getPilotoById(req.params.id);
            if (!data) return res.status(404).json({ message: "Piloto no encontrado" });
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    create: async (req, res) => {
        try {
            const result = await servicePiloto.insertPiloto(req.body);
            res.status(201).json({ message: "Piloto registrado", id: result.insertId });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    update: async (req, res) => {
        try {
            const result = await servicePiloto.updatePiloto(req.params.id, req.body);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No se encontró" });
            res.status(200).json({ message: "Registro actualizado" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    // Custom 1: PATCH para editar el nombre 
    editNombre: async (req, res) => {
        try {
            const { nombre } = req.body;
            const result = await servicePiloto.patchNombre(req.params.id, nombre);
            if (result.affectedRows === 0) return res.status(404).json({ message: "ID no existe" });
            res.status(200).json({ message: "Nombre de piloto editado" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    delete: async (req, res) => {
        try {
            const result = await servicePiloto.deletePiloto(req.params.id);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No existe" });
            res.status(200).json({ message: "Piloto eliminado" });
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    // Custom 2: GET Buscar por número de licencia específico
    getByLicencia: async (req, res) => {
        try {
            const { licencia } = req.params;
            const data = await servicePiloto.getPilotoByLicencia(licencia);
            if (!data) return res.status(404).json({ message: "Licencia no encontrada" });
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
};

module.exports = controllerPiloto; 