// src/controllers/games.controller.js
import {
  getAllGames,
  getGameById,
  createGame,
  updateGame,
  deleteGame,
} from '../models/game.model.js'

export async function listGames(req, res) {
  try {
    const games = await getAllGames()
    res.json(games)
  } catch (error) {
    console.error('Erro ao listar games:', error)
    res.status(500).json({ message: 'Erro interno ao listar jogos' })
  }
}

export async function getGame(req, res) {
  try {
    const { id } = req.params
    const game = await getGameById(id)

    if (!game) {
      return res.status(404).json({ message: 'Jogo não encontrado' })
    }

    res.json(game)
  } catch (error) {
    console.error('Erro ao obter game:', error)
    res.status(500).json({ message: 'Erro interno ao buscar jogo' })
  }
}

export async function createGameHandler(req, res) {
  try {
    const { title, platform, genre, status } = req.body

    if (!title || !platform || !genre || !status) {
      return res
        .status(400)
        .json({ message: 'title, platform, genre e status são obrigatórios' })
    }

    const newGame = await createGame({ title, platform, genre, status })
    res.status(201).json(newGame)
  } catch (error) {
    console.error('Erro ao criar game:', error)
    res.status(500).json({ message: 'Erro interno ao criar jogo' })
  }
}

export async function updateGameHandler(req, res) {
  try {
    const { id } = req.params
    const { title, platform, genre, status } = req.body

    if (!title || !platform || !genre || !status) {
      return res
        .status(400)
        .json({ message: 'title, platform, genre e status são obrigatórios' })
    }

    const updatedGame = await updateGame(id, {
      title,
      platform,
      genre,
      status,
    })

    if (!updatedGame) {
      return res.status(404).json({ message: 'Jogo não encontrado' })
    }

    res.json(updatedGame)
  } catch (error) {
    console.error('Erro ao atualizar game:', error)
    res.status(500).json({ message: 'Erro interno ao atualizar jogo' })
  }
}

export async function deleteGameHandler(req, res) {
  try {
    const { id } = req.params
    const deleted = await deleteGame(id)

    if (!deleted) {
      return res.status(404).json({ message: 'Jogo não encontrado' })
    }

    res.status(204).send()
  } catch (error) {
    console.error('Erro ao excluir game:', error)
    res.status(500).json({ message: 'Erro interno ao excluir jogo' })
  }
}
