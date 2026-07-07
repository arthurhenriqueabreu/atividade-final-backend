const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

module.exports = function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: 'Token nao informado' });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ error: 'Token mal formatado' });
    }

    try {
        const decoded = jwt.verify(token, authConfig.secret);
        req.userId = decoded.id;
        req.userEmail = decoded.email;

        return next();
    } catch (error) {
        return res.status(401).json({ error: 'Token invalido ou expirado' });
    }
};
