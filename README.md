# Atividade Final - Backend

API RESTful para controle de despesas, feita com Node.js, Express, Sequelize, MySQL, JWT, bcrypt e dotenv.

## Como rodar

1. Instalar dependências:

```bash
npm install
```

2. Criar o banco no MySQL:

```sql
CREATE DATABASE despesas_db;
```

Também deixei esse comando no arquivo `sql/script_banco.sql`.

3. Configurar o `.env`:

```bash
cp .env.example .env
```

Depois ajuste o usuário e senha do MySQL, se precisar.

4. Rodar migrations e seeders:

```bash
npm run migrate
npm run seed
```

5. Iniciar o servidor:

```bash
npm run dev
```

Servidor padrão:

```txt
http://localhost:1080
```

Documentação Swagger:

```txt
http://localhost:1080/docs
```

## Usuário de teste criado pelo seeder

```json
{
  "email": "aluno@senac.com",
  "senha": "123456"
}
```

## Rotas principais

### Auth

- `POST /users` - cadastro de usuário
- `POST /auth/login` - login

Exemplo de cadastro:

```json
{
  "nome": "Arthur Henrique Abreu",
  "email": "arthur@gmail.com",
  "senha": "123456"
}
```

Exemplo de login:

```json
{
  "email": "aluno@senac.com",
  "senha": "123456"
}
```

Depois do login, usar o token no Authorization:

```txt
Bearer SEU_TOKEN
```

### Categorias

- `GET /categories`
- `GET /categories/:id`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

Exemplo:

```json
{
  "descricao": "Alimentação"
}
```

### Despesas

- `GET /expenses`
- `GET /expenses/:id`
- `POST /expenses`
- `PUT /expenses/:id`
- `DELETE /expenses/:id`

Exemplo:

```json
{
  "valor": 45.90,
  "data": "2026-06-30",
  "status": "PAGA",
  "categoriaId": 1
}
```

Filtros disponíveis:

```txt
GET /expenses?status=PAGA&categoria=1
GET /expenses?valorMin=100&valorMax=500
GET /expenses?valorMinimo=100&valorMaximo=500
GET /expenses?dataInicio=2026-06-01&dataFim=2026-06-30
```

### Dashboard

- `GET /dashboard/total-expenses`
- `GET /dashboard/expenses-count`
- `GET /dashboard/expenses-by-category`

## Observação sobre MVC

A pasta `views` está sendo usada para receber `req` e `res`, como foi feito nas atividades de exemplo. Os `controllers` ficam com as regras principais, e os `models` representam as tabelas do Sequelize.

## Collection Postman

A collection está na pasta:

```txt
postman/Controle de Despesas.postman_collection.json
```

No Postman, basta importar a collection. O login já salva o token automaticamente na variável `token`.
