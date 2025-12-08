// src/docs/swagger.js
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Game Library API',
    version: '1.0.0',
    description:
      'API REST para gerenciamento de jogos da biblioteca (CRUD completo).',
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
      description: 'Servidor local de desenvolvimento',
    },
  ],
  tags: [
    {
      name: 'Health',
      description: 'Verificação de status do backend',
    },
    {
      name: 'Games',
      description: 'Operações de CRUD de jogos',
    },
  ],
  components: {
    schemas: {
      Game: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            example: 1,
          },
          title: {
            type: 'string',
            example: 'Título',
          },
          platform: {
            type: 'string',
            example: 'Plataforma',
          },
          genre: {
            type: 'string',
            example: 'Gênero',
          },
          status: {
            type: 'string',
            example: 'Status',
          },
          created_at: {
            type: 'string',
            format: 'date-time',
            example: '2025-11-30T12:34:56.000Z',
          },
          updated_at: {
            type: 'string',
            format: 'date-time',
            example: '2025-11-30T12:34:56.000Z',
          },
        },
      },
      GameInput: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            example: 'Título',
          },
          platform: {
            type: 'string',
            example: 'Plataforma',
          },
          genre: {
            type: 'string',
            example: 'Gênero',
          },
          status: {
            type: 'string',
            example: 'Status',
          },
        },
        required: ['title', 'platform', 'genre', 'status'],
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Mensagem de erro descritiva',
          },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Verifica se o backend está no ar',
        responses: {
          200: {
            description: 'Backend respondendo normalmente',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    message: {
                      type: 'string',
                      example: 'Backend da Game Library funcionando',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/games': {
      get: {
        tags: ['Games'],
        summary: 'Lista todos os jogos',
        responses: {
          200: {
            description: 'Lista de jogos retornada com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Game' },
                },
              },
            },
          },
          500: {
            description: 'Erro interno ao listar jogos',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Games'],
        summary: 'Cria um novo jogo',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/GameInput' },
            },
          },
        },
        responses: {
          201: {
            description: 'Jogo criado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Game' },
              },
            },
          },
          400: {
            description: 'Dados inválidos ou campos obrigatórios ausentes',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          500: {
            description: 'Erro interno ao criar jogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/games/{id}': {
      get: {
        tags: ['Games'],
        summary: 'Busca um jogo pelo ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'ID do jogo',
          },
        ],
        responses: {
          200: {
            description: 'Jogo encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Game' },
              },
            },
          },
          404: {
            description: 'Jogo não encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          500: {
            description: 'Erro interno ao buscar jogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Games'],
        summary: 'Atualiza um jogo existente',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'ID do jogo a ser atualizado',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/GameInput' },
            },
          },
        },
        responses: {
          200: {
            description: 'Jogo atualizado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Game' },
              },
            },
          },
          400: {
            description: 'Dados inválidos ou campos obrigatórios ausentes',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          404: {
            description: 'Jogo não encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          500: {
            description: 'Erro interno ao atualizar jogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Games'],
        summary: 'Exclui um jogo pelo ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'ID do jogo a ser excluído',
          },
        ],
        responses: {
          204: {
            description: 'Jogo excluído com sucesso (sem conteúdo)',
          },
          404: {
            description: 'Jogo não encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          500: {
            description: 'Erro interno ao excluir jogo',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
  },
}

export default swaggerDocument
