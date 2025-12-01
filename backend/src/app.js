// src/app.js
import express from 'express'
import cors from 'cors'
import gamesRouter from './routes/games.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

// Rota de health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend da Game Library funcionando' })
})

// Rotas de jogos
app.use('/api/games', gamesRouter)

export default app
