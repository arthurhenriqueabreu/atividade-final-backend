'use strict';

const bcrypt = require('bcrypt');

module.exports = {
    async up(queryInterface) {
        const senha = await bcrypt.hash('123456', 8);

        await queryInterface.bulkInsert('usuarios', [{
            id: 1,
            nome: 'Aluno Backend',
            email: 'aluno@senac.com',
            senha,
            createdAt: new Date(),
            updatedAt: new Date()
        }]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('usuarios', { email: 'aluno@senac.com' });
    }
};
