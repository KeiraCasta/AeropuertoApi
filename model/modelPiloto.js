const pool = require('../config/db');

const modelPiloto = {
    getPilotos: async () => {
        const [rows] = await pool.query('SELECT * FROM Pilotos');
        return rows;
    },
    getPilotoById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM Pilotos WHERE id_piloto = ?', [id]);
        return rows[0];
    },
    insertPiloto: async (data) => {
        const { nombre, licencia } = data;
        const [rows] = await pool.query('INSERT INTO Pilotos (nombre, licencia) VALUES (?, ?)', [nombre, licencia]);
        return rows;
    },
    updatePiloto: async (id, data) => {
        const { nombre, licencia } = data;
        const [rows] = await pool.query('UPDATE Pilotos SET nombre = ?, licencia = ? WHERE id_piloto = ?', [nombre, licencia, id]);
        return rows;
    },
    patchNombre: async (id, nombre) => {
        const [rows] = await pool.query('UPDATE Pilotos SET nombre = ? WHERE id_piloto = ?', [nombre, id]);
        return rows;
    },
    deletePiloto: async (id) => {
        const [rows] = await pool.query('DELETE FROM Pilotos WHERE id_piloto = ?', [id]);
        return rows;
    },
    getPilotoByLicencia: async (licencia) => {
        const [rows] = await pool.query('SELECT * FROM Pilotos WHERE licencia = ?', [licencia]);
        return rows[0];
    }
};

module.exports = modelPiloto;