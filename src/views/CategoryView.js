const CategoryController = require('../controllers/CategoryController');

class CategoryView {
    constructor() {}

    async getAll(req, res, next) {
        try {
            const categories = await CategoryController.getAll();
            return res.json(categories);
        } catch (error) {
            return next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = Number(req.params.id);
            const category = await CategoryController.getById(id);
            return res.json(category);
        } catch (error) {
            return next(error);
        }
    }

    async create(req, res, next) {
        try {
            const { descricao } = req.body || {};
            const category = await CategoryController.create(descricao);
            return res.status(201).json(category);
        } catch (error) {
            return next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = Number(req.params.id);
            const { descricao } = req.body || {};
            const category = await CategoryController.update(id, descricao);
            return res.json(category);
        } catch (error) {
            return next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const id = Number(req.params.id);
            await CategoryController.delete(id);
            return res.status(204).send();
        } catch (error) {
            return next(error);
        }
    }
}

module.exports = new CategoryView();
