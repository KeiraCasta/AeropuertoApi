const servicePuerta = require('../service/servicePuerta');

const controllerPuerta = {
    getAll: async (req, res) => {
        try {
            const data = await servicePuerta.getPuertas();
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: "Error de servidor" }); }
    },
    getById: async (req, res) => {
        try {
            const data = await servicePuerta.getPuertaById(req.params.id);
            if (!data) return res.status(404).json({ message: "Puerta no encontrada" });
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    create: async (req, res) => {
        try {
            const result = await servicePuerta.insertPuerta(req.body);
            res.status(201).json({ message: "Puerta registrada", id: result.insertId });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    update: async (req, res) => {
        try {
            const result = await servicePuerta.updatePuerta(req.params.id, req.body);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No encontrada" });
            res.status(200).json({ message: "Puerta actualizada" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    editTerminal: async (req, res) => {
        try {
            const { terminal } = req.body;
            const result = await servicePuerta.patchTerminal(req.params.id, terminal);
            if (result.affectedRows === 0) return res.status(404).json({ message: "ID no existe" });
            res.status(200).json({ message: "Terminal actualizada correctamente" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    delete: async (req, res) => {
        try {
            const result = await servicePuerta.deletePuerta(req.params.id);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No existe" });
            res.status(200).json({ message: "Puerta eliminada" });
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    getByTerminal: async (req, res) => {
        try {
            const data = await servicePuerta.getPuertasByTerminal(req.params.terminal);
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
};

module.exports = controllerPuerta;