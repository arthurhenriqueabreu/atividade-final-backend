const ExpenseController = require('../controllers/ExpenseController');

class ExpenseView {
    constructor() {}

    async getAll(req, res, next) {
        try {
            const expenses = await ExpenseController.getAll(req.query, req.userId);
            return res.json(expenses);
        } catch (error) {
            return next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = Number(req.params.id);
            const expense = await ExpenseController.getById(id, req.userId);
            return res.json(expense);
        } catch (error) {
            return next(error);
        }
    }

    async create(req, res, next) {
        try {
            const expense = await ExpenseController.create(req.body || {}, req.userId);
            return res.status(201).json(expense);
        } catch (error) {
            return next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = Number(req.params.id);
            const expense = await ExpenseController.update(id, req.body || {}, req.userId);
            return res.json(expense);
        } catch (error) {
            return next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = Number(req.params.id);
            await ExpenseController.delete(id, req.userId);
            return res.status(204).send();
        } catch (error) {
            return next(error);
        }
    }
}

module.exports = new ExpenseView();
