// src/app.js
import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import swaggerDocument from './docs/swagger.js'
import gamesRouter from './routes/games.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend da Game Library funcionando' })
})

// Rotas de jogos
app.use('/api/games', gamesRouter)

export default app
