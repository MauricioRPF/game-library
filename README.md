# Game Library – Biblioteca de Jogos

Aplicação web para gerenciamento de uma **biblioteca de jogos** com:

- Autenticação via **conta Google** (Firebase Authentication)
- Manutenção de sessão com **Pinia**
- CRUD completo de **jogos**
- Integração **frontend (Vue 3 + Vuetify)** ↔ **backend (Express + PostgreSQL)** via API REST

---

## Integrantes do grupo

> Substitua pelos nomes reais do grupo.

- Nome Completo 1  
- Nome Completo 2  
- Nome Completo 3  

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
- Banco de dados relacional: **PostgreSQL**

> Observação: o backend usa PostgreSQL local. A migração para MySQL ou Supabase (PostgreSQL gerenciado) é direta, bastando ajustar a conexão e o script de criação da tabela.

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
