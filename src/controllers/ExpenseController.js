const { Op } = require('sequelize');
const { Expense, Category } = require('../models');

class ExpenseController {
    constructor() {}

    montaFiltro(query, usuarioId) {
        const where = { usuarioId };

        if (query.status) {
            where.status = String(query.status).toUpperCase();
        }

        if (query.categoria || query.categoriaId) {
            where.categoriaId = Number(query.categoria || query.categoriaId);
        }

        const valorMin = query.valorMin || query.valorMinimo;
        const valorMax = query.valorMax || query.valorMaximo;

        if (valorMin || valorMax) {
            where.valor = {};

            if (valorMin) {
                where.valor[Op.gte] = Number(valorMin);
            }

            if (valorMax) {
                where.valor[Op.lte] = Number(valorMax);
            }
        }

        const dataInicio = query.dataInicio || query.inicio;
        const dataFim = query.dataFim || query.fim;

        if (dataInicio || dataFim) {
            where.data = {};

            if (dataInicio) {
                where.data[Op.gte] = dataInicio;
            }

            if (dataFim) {
                where.data[Op.lte] = dataFim;
            }
        }

        return where;
    }

    async getAll(query, usuarioId) {
        const where = this.montaFiltro(query, usuarioId);

        return await Expense.findAll({
            where,
            include: [
                { model: Category, as: 'categoria', attributes: ['id', 'descricao'] }
            ],
            order: [['data', 'DESC'], ['id', 'DESC']]
        });
    }

    async getById(id, usuarioId) {
        const expense = await Expense.findOne({
            where: { id, usuarioId },
            include: [
                { model: Category, as: 'categoria', attributes: ['id', 'descricao'] }
            ]
        });

        if (!expense) {
            const error = new Error('Despesa nao encontrada');
            error.status = 404;
            throw error;
        }

        return expense;
    }

    async create(dados, usuarioId) {
        const { valor, data, status, categoriaId } = dados;

        if (!valor || !data || !categoriaId) {
            const error = new Error('Valor, data e categoria sao obrigatorios');
            error.status = 400;
            throw error;
        }

        if (Number(valor) <= 0) {
            const error = new Error('O valor precisa ser maior que zero');
            error.status = 400;
            throw error;
        }

        if (status && !['PENDENTE', 'PAGA'].includes(String(status).toUpperCase())) {
            const error = new Error('Status deve ser PENDENTE ou PAGA');
            error.status = 400;
            throw error;
        }

        const category = await Category.findByPk(categoriaId);

        if (!category) {
            const error = new Error('Categoria informada nao existe');
            error.status = 400;
            throw error;
        }

        return await Expense.create({
            valor,
            data,
            status: status ? String(status).toUpperCase() : 'PENDENTE',
            categoriaId,
            usuarioId
        });
    }

    async update(id, dados, usuarioId) {
        const expense = await this.getById(id, usuarioId);
        const { valor, data, status, categoriaId } = dados;

        if (valor !== undefined && Number(valor) <= 0) {
            const error = new Error('O valor precisa ser maior que zero');
            error.status = 400;
            throw error;
        }

        if (status && !['PENDENTE', 'PAGA'].includes(String(status).toUpperCase())) {
            const error = new Error('Status deve ser PENDENTE ou PAGA');
            error.status = 400;
            throw error;
        }

        if (categoriaId) {
            const category = await Category.findByPk(categoriaId);

            if (!category) {
                const error = new Error('Categoria informada nao existe');
                error.status = 400;
                throw error;
            }
        }

        expense.valor = valor !== undefined ? valor : expense.valor;
        expense.data = data || expense.data;
        expense.status = status ? String(status).toUpperCase() : expense.status;
        expense.categoriaId = categoriaId || expense.categoriaId;

        await expense.save();
        return expense;
    }

    async delete(id, usuarioId) {
        const expense = await this.getById(id, usuarioId);
        await expense.destroy();
        return null;
    }
}

module.exports = new ExpenseController();
