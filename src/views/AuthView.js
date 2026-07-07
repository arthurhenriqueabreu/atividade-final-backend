const AuthController = require('../controllers/AuthController');

class AuthView {
    constructor() {}

    async login(req, res, next) {
        try {
            const { email, senha } = req.body || {};
            const auth = await AuthController.login(email, senha);
            return res.json(auth);
        } catch (error) {
            console.error('Erro em login:', error.message);
            return next(error);
        }
    }
}

module.exports = new AuthView();
