const pool = require('../config/db');

const vuelos = {
    getVuelos: async () => {
        const [rows] = await pool.query('SELECT v.*, a.modelo, p.nombre as piloto FROM vuelos v JOIN aviones a ON v.id_avion = a.id_avion JOIN pilotos p ON v.id_piloto = p.id_piloto');
        return rows;
    },
    getVueloById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM vuelos WHERE id_vuelo = ?', [id]);
        return rows[0];
    },
    insertVuelo: async (data) => {
        const { numero_vuelo, origen, destino, salida_hora, llegada_hora, id_avion, id_piloto, id_puerta } = data;
        const [rows] = await pool.query('INSERT INTO vuelos (numero_vuelo, origen, destino, salida_hora, llegada_hora, id_avion, id_piloto, id_puerta) VALUES (?,?,?,?,?,?,?,?)', 
        [numero_vuelo, origen, destino, salida_hora, llegada_hora, id_avion, id_piloto, id_puerta]);
        return rows;
    },
    updateVuelo: async (id, data) => {
        const { numero_vuelo, origen, destino, salida_hora, llegada_hora, id_avion, id_piloto, id_puerta } = data;
        const [rows] = await pool.query('UPDATE vuelos SET numero_vuelo=?, origen=?, destino=?, salida_hora=?, llegada_hora=?, id_avion=?, id_piloto=?, id_puerta=? WHERE id_vuelo=?', 
        [numero_vuelo, origen, destino, salida_hora, llegada_hora, id_avion, id_piloto, id_puerta, id]);
        return rows;
    },
    patchEstado: async (id, estado) => {
        const [rows] = await pool.query('UPDATE vuelos SET estado = ? WHERE id_vuelo = ?', [estado, id]);
        return rows;
    },
    deleteVuelo: async (id) => {
        const [rows] = await pool.query('DELETE FROM vuelos WHERE id_vuelo = ?', [id]);
        return rows;
    },
    getVuelosByDestino: async (destino) => {
        const [rows] = await pool.query('SELECT * FROM vuelos WHERE destino = ?', [destino]);
        return rows;
    }
};

module.exports = vuelos;