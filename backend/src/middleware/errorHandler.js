/**
 * Middleware central de manejo de errores de Express.
 */
export function errorHandler(err, req, res, next) {
    console.error('Error interno del servidor:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Error interno del servidor.'
    });
}
