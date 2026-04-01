const pool = require('../config/db');

const pasajeros = {
    getPasajeros: async () => {
        const [rows] = await pool.query('SELECT p.*, v.destino FROM pasajeros p JOIN vuelos v ON p.id_vuelo = v.id_vuelo');
        return rows;
    },
    getPasajeroById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM pasajeros WHERE id_pasajero = ?', [id]);
        return rows[0];
    },
    insertPasajero: async (data) => {
        const { nombre, pasaporte, asiento, id_vuelo, visa } = data;
        const [rows] = await pool.query('INSERT INTO pasajeros (nombre, pasaporte, asiento, id_vuelo, visa) VALUES (?,?,?,?,?)', [nombre, pasaporte, asiento, id_vuelo, visa || null]);
        return rows;
    },
    updatePasajero: async (id, data) => {
        const { nombre, pasaporte, asiento, id_vuelo, visa } = data;
        const [rows] = await pool.query('UPDATE pasajeros SET nombre=?, pasaporte=?, asiento=?, id_vuelo=?, visa=? WHERE id_pasajero=?', [nombre, pasaporte, asiento, id_vuelo, visa || null, id]);
        return rows;
    },
    patchNombre: async (id, nombre) => {
        const [rows] = await pool.query('UPDATE pasajeros SET nombre = ? WHERE id_pasajero = ?', [nombre, id]);
        return rows;
    },
    deletePasajero: async (id) => {
        const [rows] = await pool.query('DELETE FROM pasajeros WHERE id_pasajero = ?', [id]);
        return rows;
    },
    getPasajerosConVisa: async () => {
        const [rows] = await pool.query('SELECT * FROM pasajeros WHERE visa IS NOT NULL');
        return rows;
    }
};

module.exports = pasajeros;