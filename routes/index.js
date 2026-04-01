var express = require('express');
var router = express.Router();

const cv = require('../controller/controllerVuelo');
const cp = require('../controller/controllerPasajero');
const cPiloto = require('../controller/controllerPiloto');
const cAvion = require('../controller/controllerAvion');
const cPuerta = require('../controller/controllerPuerta');

// --- 1. IMPORTAR TODOS LOS VALIDADORES ---
// Asegúrate que tu validator.js tenga estos nombres exactos
const { validarAvion, validarVuelo, validarPasajero } = require('../middlewares/validator');

// --- RUTA PARA LA DOCUMENTACIÓN (HBS) ---
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Aeropuerto' });
});

// --- VUELOS ---
router.get('/vuelos', cv.getAll);
router.get('/vuelos/:id', cv.getById);
// CAMBIO: Usar validarVuelo
router.post('/vuelos', validarVuelo, cv.create); 
router.put('/vuelos/:id', validarVuelo, cv.update);
router.patch('/vuelos/:id/estado', cv.patchStatus);
router.delete('/vuelos/:id', cv.delete);
router.get('/vuelos/destino/:destino', cv.getByDestino);

// --- PASAJEROS ---
router.get('/pasajeros', cp.getAll);
router.get('/pasajeros/:id', cp.getById);
// CAMBIO: Usar validarPasajero
router.post('/pasajeros', validarPasajero, cp.create);
router.put('/pasajeros/:id', validarPasajero, cp.update);
router.patch('/pasajeros/:id/nombre', cp.editNombre);
router.delete('/pasajeros/:id', cp.delete);
router.get('/pasajeros/docs/con-visa', cp.getVisaList);

// --- PILOTOS ---
router.get('/pilotos', cPiloto.getAll);
router.get('/pilotos/:id', cPiloto.getById);
router.post('/pilotos', cPiloto.create); // Aquí podrías agregar validarPiloto luego
router.put('/pilotos/:id', cPiloto.update);
router.patch('/pilotos/:id/nombre', cPiloto.editNombre);
router.delete('/pilotos/:id', cPiloto.delete);
router.get('/pilotos/buscar/licencia/:licencia', cPiloto.getByLicencia);

// --- AVIONES ---
router.get('/aviones', cAvion.getAviones);
router.get('/aviones/:id', cAvion.getById);
// Aquí SI se queda validarAvion
router.post('/aviones', validarAvion, cAvion.create);
router.put('/aviones/:id', validarAvion, cAvion.update);
router.patch('/aviones/:id/capacidad', cAvion.editCapacidad);
router.delete('/aviones/:id', cAvion.delete);
router.get('/aviones/filtro/grandes', cAvion.getGrandes);

// --- PUERTAS ---
router.get('/puertas', cPuerta.getAll);
router.get('/puertas/:id', cPuerta.getById);
router.post('/puertas', cPuerta.create);
router.put('/puertas/:id', cPuerta.update);
router.patch('/puertas/:id/terminal', cPuerta.editTerminal);
router.delete('/puertas/:id', cPuerta.delete);
router.get('/puertas/filtro/terminal/:terminal', cPuerta.getByTerminal);

module.exports = router;