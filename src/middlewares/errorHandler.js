module.exports = function errorHandler(error, req, res, next) {
    console.error('Erro tratado:', error.message);

    if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({ error: error.errors[0].message });
    }

    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ error: 'Registro duplicado' });
    }

    if (error.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({ error: 'Registro possui relacionamento com outro cadastro' });
    }

    const status = error.status || 500;

    return res.status(status).json({
        error: error.message || 'Erro interno do servidor'
    });
};
