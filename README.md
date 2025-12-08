# Game Library – Biblioteca de Jogos

Aplicação web para gerenciamento de uma **biblioteca de jogos** com:

- Autenticação via **conta Google** (Firebase Authentication)
- Manutenção de sessão com **Pinia**
- CRUD completo de **jogos**
- Integração **frontend (Vue 3 + Vuetify)** ↔ **backend (Express + PostgreSQL)** via API REST

---

## Tecnologias utilizadas

### Frontend

- [Vue.js 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Vuetify 3](https://vuetifyjs.com/) – layout, botões, tabelas, diálogos, formulários
- [Vue Router](https://router.vuejs.org/) – rotas
- [Pinia](https://pinia.vuejs.org/) – estado global (autenticação)
- [Axios](https://axios-http.com/) – requisições HTTP
- [Firebase Authentication](https://firebase.google.com/products/auth) – login com Google

### Backend

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [pg](https://node-postgres.com/) – driver para PostgreSQL
- [dotenv](https://github.com/motdotla/dotenv) – variáveis de ambiente
- [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) – documentação interativa da API
- Banco de dados relacional: **PostgreSQL**

---

## Descrição do sistema

Tema: **Biblioteca de jogos**

Funcionalidades principais:

- Login com **conta Google**  
- Manutenção de sessão no **Pinia** (nome, e-mail, foto do usuário autenticado)
- Rotas protegidas: somente usuário autenticado acessa as telas internas
- CRUD de jogos:
  - Criar jogo
  - Listar jogos
  - Editar jogo
  - Excluir jogo

### Modelo de dados – Jogo

Tabela `games`:

- `id` – inteiro, chave primária
- `title` – título do jogo (obrigatório)
- `platform` – plataforma (PC, PS5, Xbox, Switch, etc.) – obrigatório
- `genre` – gênero (RPG, Ação, Esporte, etc.) – obrigatório
- `status` – status do jogo (ex.: “Não iniciado”, “Jogando”, “Finalizado”) – obrigatório
- `created_at` – data/hora de criação
- `updated_at` – data/hora de atualização

---

## Documentação da API com Swagger

A API do backend foi documentada utilizando **Swagger (OpenAPI 3)** e exposta através do pacote `swagger-ui-express`.

- Arquivo de especificação: `src/docs/swagger.js`
- Rotas documentadas:
  - `GET /api/health` – verificação de status do backend
  - `GET /api/games` – lista todos os jogos
  - `POST /api/games` – cria um novo jogo
  - `GET /api/games/{id}` – busca jogo por ID
  - `PUT /api/games/{id}` – atualiza jogo existente
  - `DELETE /api/games/{id}` – exclui jogo por ID

A documentação interativa pode ser acessada em:

```text
http://localhost:3000/api-docs
