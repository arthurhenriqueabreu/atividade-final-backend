const bcrypt = require('bcrypt');
const { User } = require('../models');

class UserController {
    constructor() {}

    removeSenha(user) {
        const data = user.dataValues || user;
        const { senha, ...resto } = data;
        return resto;
    }

    async create(nome, email, senha) {
        if (!nome || !email || !senha) {
            const error = new Error('Nome, email e senha sao obrigatorios');
            error.status = 400;
            throw error;
        }

        if (senha.length < 6) {
            const error = new Error('A senha deve ter no minimo 6 caracteres');
            error.status = 400;
            throw error;
        }

        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            const error = new Error('Email ja cadastrado');
            error.status = 400;
            throw error;
        }

        const senhaCriptografada = await bcrypt.hash(senha, 8);

        const user = await User.create({
            nome,
            email,
            senha: senhaCriptografada
        });

        return this.removeSenha(user);
    }
}

module.exports = new UserController();
