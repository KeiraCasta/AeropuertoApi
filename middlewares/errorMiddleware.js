// Este middleware captura errores y los manda a la vista de HBS
const errorHandler = (err, req, res, next) => {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error'); // Aquí usa tus plantillas HBS
};

module.exports = errorHandler;