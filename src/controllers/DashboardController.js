const { fn, col } = require('sequelize');
const { Expense, Category } = require('../models');

class DashboardController {
    constructor() {}

    async totalExpenses(usuarioId) {
        const total = await Expense.sum('valor', {
            where: { usuarioId }
        });

        return {
            total: Number(total || 0)
        };
    }

    async expensesCount(usuarioId) {
        const quantidade = await Expense.count({
            where: { usuarioId }
        });

        return { quantidade };
    }

    async expensesByCategory(usuarioId) {
        const dados = await Expense.findAll({
            attributes: [
                [fn('SUM', col('valor')), 'total']
            ],
            where: { usuarioId },
            include: [
                { model: Category, as: 'categoria', attributes: ['descricao'] }
            ],
            group: ['categoria.id', 'categoria.descricao'],
            raw: true
        });

        return dados.map(item => {
            return {
                categoria: item['categoria.descricao'],
                total: Number(item.total || 0)
            };
        });
    }
}

module.exports = new DashboardController();
