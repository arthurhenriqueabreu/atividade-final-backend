const express = require('express');
const UserView = require('../views/UserView');

const router = express.Router();

router.post('/', UserView.create);

module.exports = router;
