var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan'); // Logger de consola (Morgan)
var cors = require('cors');


// --- 1. IMPORTAR TUS RUTAS ---
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

// --- 2. IMPORTAR TUS MIDDLEWARES PERSONALIZADOS ---
const loggerCustom = require('./middlewares/logger'); 
const errorHandler = require('./middlewares/errorMiddleware');
const corsMiddleware = require('./middlewares/cors');

var app = express();

// --- CONFIGURACIÓN DEL MOTOR DE VISTAS (HBS) ---
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// --- 3. MIDDLEWARES GLOBALES ---
app.use(cors());              // Permite conexión con el Dashboard
app.use(logger('dev'));       // Morgan para ver peticiones simples
app.use(loggerCustom);        // Tu logger con fecha y hora para impresionar al profe
app.use(express.json());      // Para leer el body de los JSON
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public'))); // Servir archivos estáticos

// --- 4. DEFINICIÓN DE RUTAS ---
app.use('/', indexRouter);
app.use('/users', usersRouter);

// --- 5. MANEJO DE ERRORES (MIDDLEWARES DE CIERRE) ---

// Catch 404: Si la ruta no existe, crea el error y lo pasa al siguiente middleware
app.use(function(req, res, next) {
  next(createError(404));
});



// Error Handler Centralizado: Tu middleware que renderiza la página de error
app.use(errorHandler);

app.use(corsMiddleware);

module.exports = app;