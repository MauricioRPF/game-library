// src/services/gamesService.js
import apiClient from './apiClient'

export async function fetchGames() {
  const response = await apiClient.get('/games')
  return response.data
}

export async function createGame(game) {
  const response = await apiClient.post('/games', game)
  return response.data
}

export async function updateGame(id, game) {
  const response = await apiClient.put(`/games/${id}`, game)
  return response.data
}

export async function deleteGame(id) {
  await apiClient.delete(`/games/${id}`)
}
