const database = require('./database');

module.exports = {
    development: database,
    test: database,
    production: database
};
