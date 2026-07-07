'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('categorias', [
            {
                id: 1,
                descricao: 'Alimentação',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: 2,
                descricao: 'Transporte',
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: 3,
                descricao: 'Faculdade',
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('categorias', null, {});
    }
};
