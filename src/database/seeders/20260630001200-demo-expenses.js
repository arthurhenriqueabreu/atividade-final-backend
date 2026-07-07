'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('despesas', [
            {
                valor: 42.90,
                data: '2026-06-20',
                status: 'PAGA',
                categoriaId: 1,
                usuarioId: 1,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                valor: 18.50,
                data: '2026-06-21',
                status: 'PAGA',
                categoriaId: 2,
                usuarioId: 1,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                valor: 120.00,
                data: '2026-06-25',
                status: 'PENDENTE',
                categoriaId: 3,
                usuarioId: 1,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('despesas', null, {});
    }
};
