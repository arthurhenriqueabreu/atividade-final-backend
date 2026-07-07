const { Category, Expense } = require('../models');

class CategoryController {
    constructor() {}

    async getAll() {
        return await Category.findAll({ order: [['id', 'ASC']] });
    }

    async getById(id) {
        const category = await Category.findByPk(id);

        if (!category) {
            const error = new Error('Categoria nao encontrada');
            error.status = 404;
            throw error;
        }

        return category;
    }

    async create(descricao) {
        if (!descricao) {
            const error = new Error('Descricao da categoria e obrigatoria');
            error.status = 400;
            throw error;
        }

        return await Category.create({ descricao });
    }

    async update(id, descricao) {
        if (!descricao) {
            const error = new Error('Descricao da categoria e obrigatoria');
            error.status = 400;
            throw error;
        }

        const category = await this.getById(id);
        category.descricao = descricao;
        await category.save();

        return category;
    }

    async delete(id) {
        const category = await this.getById(id);
        const totalDespesas = await Expense.count({ where: { categoriaId: id } });

        if (totalDespesas > 0) {
            const error = new Error('Nao e possivel apagar uma categoria que ja possui despesas');
            error.status = 400;
            throw error;
        }

        await category.destroy();
        return null;
    }
}

module.exports = new CategoryController();
