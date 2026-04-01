const serviceAvion = require('../service/serviceAvion');

const controllerAvion = {
    getAviones: async (req, res) => {
        try {
            // Llamamos al SERVICE, no al MODEL
            const data = await serviceAvion.getAviones(); 
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    getById: async (req, res) => {
        try {
            const data = await serviceAvion.getAvionById(req.params.id);
            if (!data) return res.status(404).json({ message: "Avión no encontrado" });
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    create: async (req, res) => {
        try {
            const result = await serviceAvion.insertAvion(req.body);
            res.status(201).json({ message: "Avión registrado", id: result.insertId });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    update: async (req, res) => {
        try {
            const result = await serviceAvion.updateAvion(req.params.id, req.body);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No encontrado" });
            res.status(200).json({ message: "Avión actualizado" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    editCapacidad: async (req, res) => {
        try {
            const { capacidad } = req.body;
            const result = await serviceAvion.patchCapacidad(req.params.id, capacidad);
            if (result.affectedRows === 0) return res.status(404).json({ message: "ID no existe" });
            res.status(200).json({ message: "Capacidad actualizada" });
        } catch (err) { res.status(400).json({ error: err.message }); }
    },
    delete: async (req, res) => {
        try {
            const result = await serviceAvion.deleteAvion(req.params.id);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No existe" });
            res.status(200).json({ message: "Avión eliminado" });
        } catch (err) { res.status(500).json({ error: err.message }); }
    },
    getGrandes: async (req, res) => {
        try {
            const data = await serviceAvion.getAvionesGrandes();
            res.status(200).json(data);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
};

module.exports = controllerAvion;