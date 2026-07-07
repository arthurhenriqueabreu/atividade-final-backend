const express = require('express');
const AuthView = require('../views/AuthView');

const router = express.Router();

router.post('/login', AuthView.login);

module.exports = router;
