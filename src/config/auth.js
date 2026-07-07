require('dotenv').config();

module.exports = {
    secret: process.env.JWT_SECRET || 'segredo_backend_atividade',
    expiresIn: process.env.JWT_EXPIRES || '1d'
};
