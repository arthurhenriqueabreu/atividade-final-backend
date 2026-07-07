const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const authConfig = require('../config/auth');

class AuthController {
    constructor() {}

    async login(email, senha) {
        if (!email || !senha) {
            const error = new Error('Email e senha sao obrigatorios');
            error.status = 400;
            throw error;
        }

        const user = await User.findOne({ where: { email } });

        if (!user) {
            const error = new Error('Usuario ou senha invalidos');
            error.status = 401;
            throw error;
        }

        const senhaCorreta = await bcrypt.compare(senha, user.senha);

        if (!senhaCorreta) {
            const error = new Error('Usuario ou senha invalidos');
            error.status = 401;
            throw error;
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            authConfig.secret,
            { expiresIn: authConfig.expiresIn }
        );

        return {
            token,
            user: {
                id: user.id,
                nome: user.nome,
                email: user.email
            }
        };
    }
}

module.exports = new AuthController();
