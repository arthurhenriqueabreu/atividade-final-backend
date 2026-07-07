const express = require('express');
const DashboardView = require('../views/DashboardView');

const router = express.Router();

router.get('/total-expenses', DashboardView.totalExpenses);
router.get('/expenses-count', DashboardView.expensesCount);
router.get('/expenses-by-category', DashboardView.expensesByCategory);

module.exports = router;
