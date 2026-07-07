const express = require('express');
const CategoryView = require('../views/CategoryView');

const router = express.Router();

router.get('/', CategoryView.getAll);
router.get('/:id', CategoryView.getById);
router.post('/', CategoryView.create);
router.put('/:id', CategoryView.update);
router.delete('/:id', CategoryView.delete);

module.exports = router;
