const serviceVuelo = require('../service/serviceVuelo');

const controllerVuelo = {
    getAll: async (req, res) => {
        try {
            const data = await serviceVuelo.getVuelos();
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    getById: async (req, res) => {
        try {
            const data = await serviceVuelo.getVueloById(req.params.id);
            if (!data) return res.status(404).json({ message: "Vuelo no encontrado" });
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    create: async (req, res) => {
        try {
            const result = await serviceVuelo.insertVuelo(req.body);
            res.status(201).json({ message: "Vuelo creado con éxito", id: result.insertId });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    update: async (req, res) => {
        try {
            const result = await serviceVuelo.updateVuelo(req.params.id, req.body);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No se encontró el vuelo" });
            res.status(200).json({ message: "Vuelo actualizado totalmente" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    patchStatus: async (req, res) => {
        try {
            const { estado } = req.body;
            await serviceVuelo.patchEstado(req.params.id, estado);
            res.status(200).json({ message: "Estado del vuelo actualizado" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    delete: async (req, res) => {
        try {
            const result = await serviceVuelo.deleteVuelo(req.params.id);
            if (result.affectedRows === 0) return res.status(404).json({ message: "Vuelo no encontrado" });
            res.status(200).json({ message: "Vuelo eliminado correctamente" });
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    getByDestino: async (req, res) => {
        try {
            const data = await serviceVuelo.getVuelosByDestino(req.params.destino);
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
};

module.exports = controllerVuelo;