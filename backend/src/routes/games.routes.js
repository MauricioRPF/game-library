// src/routes/games.routes.js
import { Router } from 'express'
import {
  listGames,
  getGame,
  createGameHandler,
  updateGameHandler,
  deleteGameHandler,
} from '../controllers/games.controller.js'

const router = Router()

router.get('/', listGames)
router.get('/:id', getGame)
router.post('/', createGameHandler)
router.put('/:id', updateGameHandler)
router.delete('/:id', deleteGameHandler)

export default router
