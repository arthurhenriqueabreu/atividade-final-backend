const UserController = require('../controllers/UserController');

class UserView {
    constructor() {}

    async create(req, res, next) {
        try {
            const { nome, email, senha } = req.body || {};
            const user = await UserController.create(nome, email, senha);
            return res.status(201).json(user);
        } catch (error) {
            console.error('Erro em create user:', error.message);
            return next(error);
        }
    }
}

module.exports = new UserView();
