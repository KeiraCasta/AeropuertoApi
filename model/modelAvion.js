const pool = require('../config/db');

const modelAvion = {
    getAviones: async () => {
        const [rows] = await pool.query('SELECT * FROM Aviones');
        return rows;
    },
    getAvionById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM Aviones WHERE id_avion = ?', [id]);
        return rows[0];
    },
    insertAvion: async (data) => {
        const { modelo, capacidad } = data;
        const [rows] = await pool.query('INSERT INTO Aviones (modelo, capacidad) VALUES (?, ?)', [modelo, capacidad]);
        return rows;
    },
    updateAvion: async (id, data) => {
        const { modelo, capacidad } = data;
        const [rows] = await pool.query('UPDATE Aviones SET modelo=?, capacidad=? WHERE id_avion=?', [modelo, capacidad, id]);
        return rows;
    },
    patchCapacidad: async (id, capacidad) => {
        const [rows] = await pool.query('UPDATE Aviones SET capacidad = ? WHERE id_avion = ?', [capacidad, id]);
        return rows;
    },
    deleteAvion: async (id) => {
        const [rows] = await pool.query('DELETE FROM Aviones WHERE id_avion = ?', [id]);
        return rows;
    },
    getAvionesGrandes: async () => {
        const [rows] = await pool.query('SELECT * FROM Aviones WHERE capacidad > 150');
        return rows;
    }
};

module.exports = modelAvion;