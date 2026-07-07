require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const sequelize = require('./database');
require('./models');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const port = process.env.PORT || 1080;

app.use(express.json());

app.get('/', (req, res) => {
    return res.send('API de controle de despesas');
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(routes);
app.use(errorHandler);

async function main() {
    try {
        await sequelize.authenticate();
        console.log('Conexao com o banco de dados estabelecida com sucesso.');

        app.listen(port, () => {
            console.info(`Servidor rodando na porta ${port}`);
        });
    } catch (error) {
        console.error('Nao foi possivel conectar ao banco de dados:', error.message);
    }
}

main();

module.exports = app;
