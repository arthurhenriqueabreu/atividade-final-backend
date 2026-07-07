const DashboardController = require('../controllers/DashboardController');

class DashboardView {
    constructor() {}

    async totalExpenses(req, res, next) {
        try {
            const total = await DashboardController.totalExpenses(req.userId);
            return res.json(total);
        } catch (error) {
            return next(error);
        }
    }

    async expensesCount(req, res, next) {
        try {
            const quantidade = await DashboardController.expensesCount(req.userId);
            return res.json(quantidade);
        } catch (error) {
            return next(error);
        }
    }

    async expensesByCategory(req, res, next) {
        try {
            const dados = await DashboardController.expensesByCategory(req.userId);
            return res.json(dados);
        } catch (error) {
            return next(error);
        }
    }
}

module.exports = new DashboardView();
