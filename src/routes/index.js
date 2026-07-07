const express = require('express');
const userRoutes = require('./userRoutes');
const authRoutes = require('./authRoutes');
const categoryRoutes = require('./categoryRoutes');
const expenseRoutes = require('./expenseRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);

// Daqui para baixo so acessa logado
router.use(authMiddleware);
router.use('/categories', categoryRoutes);
router.use('/expenses', expenseRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
