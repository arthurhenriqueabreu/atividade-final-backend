const User = require('./User');
const Category = require('./Category');
const Expense = require('./Expense');

User.hasMany(Expense, {
    foreignKey: 'usuarioId',
    as: 'despesas'
});

Expense.belongsTo(User, {
    foreignKey: 'usuarioId',
    as: 'usuario'
});

Category.hasMany(Expense, {
    foreignKey: 'categoriaId',
    as: 'despesas'
});

Expense.belongsTo(Category, {
    foreignKey: 'categoriaId',
    as: 'categoria'
});

module.exports = {
    User,
    Category,
    Expense
};
