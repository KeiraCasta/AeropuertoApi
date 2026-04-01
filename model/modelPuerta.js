const pool = require('../config/db');

const modelPuerta = {
    getPuertas: async () => {
        const [rows] = await pool.query('SELECT * FROM Puertas');
        return rows;
    },
    getPuertaById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM Puertas WHERE id_puerta = ?', [id]);
        return rows[0];
    },
    insertPuerta: async (data) => {
        const { numero_puerta, terminal } = data;
        const [rows] = await pool.query('INSERT INTO Puertas (numero_puerta, terminal) VALUES (?, ?)', [numero_puerta, terminal]);
        return rows;
    },
    updatePuerta: async (id, data) => {
        const { numero_puerta, terminal } = data;
        const [rows] = await pool.query('UPDATE Puertas SET numero_puerta = ?, terminal = ? WHERE id_puerta = ?', [numero_puerta, terminal, id]);
        return rows;
    },
    patchTerminal: async (id, terminal) => {
        const [rows] = await pool.query('UPDATE Puertas SET terminal = ? WHERE id_puerta = ?', [terminal, id]);
        return rows;
    },
    deletePuerta: async (id) => {
        const [rows] = await pool.query('DELETE FROM Puertas WHERE id_puerta = ?', [id]);
        return rows;
    },
    getPuertasByTerminal: async (terminal) => {
        const [rows] = await pool.query('SELECT * FROM Puertas WHERE terminal = ?', [terminal]);
        return rows;
    }
};

module.exports = modelPuerta;