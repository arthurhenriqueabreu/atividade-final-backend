const express = require('express');
const ExpenseView = require('../views/ExpenseView');

const router = express.Router();

router.get('/', ExpenseView.getAll);
router.get('/:id', ExpenseView.getById);
router.post('/', ExpenseView.create);
router.put('/:id', ExpenseView.update);
router.delete('/:id', ExpenseView.delete);

module.exports = router;
