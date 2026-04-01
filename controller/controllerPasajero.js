const servicePasajero = require('../service/servicePasajero');

const controllerPasajero = {
    // 1. GET (Listado completo)
    getAll: async (req, res) => {
        try {
            const data = await servicePasajero.getPasajeros();
            res.status(200).json(data);
        } catch (err) { 
            res.status(500).json({ error: "Error al obtener pasajeros" }); 
        }
    },

    //GET Por ID)
    getById: async (req, res) => {
        try {
            const data = await servicePasajero.getPasajeroById(req.params.id);
            if (!data) return res.status(404).json({ message: "Pasajero no encontrado" });
            res.status(200).json(data);
        } catch (err) { 
            res.status(500).json({ error: err.message }); 
        }
    },

    // 3. POST (Crear nuevo)
    create: async (req, res) => {
        try {
            const result = await servicePasajero.insertPasajero(req.body);
            res.status(201).json({ 
                message: "Pasajero registrado con éxito", 
                id: result.insertId 
            });
        } catch (err) { 
            res.status(400).json({ error: err.message }); 
        }
    },

    // 4. PUT (Actualizar todo el registro)
    update: async (req, res) => {
        try {
            const result = await servicePasajero.updatePasajero(req.params.id, req.body);
            if (result.affectedRows === 0) return res.status(404).json({ message: "ID de pasajero no existe" });
            res.status(200).json({ message: "Datos del pasajero actualizados totalmente" });
        } catch (err) { 
            res.status(400).json({ error: "Error al actualizar datos" }); 
        }
    },

    // 5. PATCH (Custom 1: Editar solo el nombre)
    editNombre: async (req, res) => {
        try {
            const { nombre } = req.body;
            const result = await servicePasajero.patchNombre(req.params.id, nombre);
            if (result.affectedRows === 0) return res.status(404).json({ message: "No se encontró el ID" });
            res.status(200).json({ message: "Nombre del pasajero corregido" });
        } catch (err) { 
            res.status(400).json({ error: "No se pudo editar el nombre" }); 
        }
    },

    // 6. DELETE (Eliminar)
    delete: async (req, res) => {
        try {
            const result = await servicePasajero.deletePasajero(req.params.id);
            if (result.affectedRows === 0) return res.status(404).json({ message: "El pasajero no existe" });
            res.status(200).json({ message: "Pasajero eliminado del sistema" });
        } catch (err) { 
            res.status(500).json({ error: "Error al eliminar registro" }); 
        }
    },

    // 7. GET (Custom 2: Filtrar los que tienen visa)
    getVisaList: async (req, res) => {
        try {
            const data = await servicePasajero.getVisaList();
            res.status(200).json(data);
        } catch (err) { 
            res.status(500).json({ error: "Error al filtrar por visa" }); 
        }
    }
};

module.exports = controllerPasajero;