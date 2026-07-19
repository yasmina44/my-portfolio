import swaggerJsdoc from 'swagger-jsdoc'
import { env } from './env'

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Yasmin Ahmed Portfolio API',
      version: '1.0.0',
      description:
        'REST API for the Yasmin Ahmed portfolio — profile, projects, hobbies, and contact messages.',
      contact: {
        name: 'Yasmin Ahmed',
        email: 'yasminhaji143@gmail.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${env.port}`,
        description: 'Local development',
      },
      {
        url: `http://127.0.0.1:${env.port}`,
        description: 'Local development (loopback)',
      },
    ],

    tags: [
      { name: 'Health', description: 'API health check' },
      { name: 'Auth', description: 'Admin login and session' },
      { name: 'Profile', description: 'Profile and skills' },
      { name: 'Projects', description: 'Portfolio projects' },
      { name: 'Hobbies', description: 'Hobbies list' },
      { name: 'Contact', description: 'Contact messages' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Route not found' },
          },
        },
        AuthUser: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string', format: 'email' },
            name: { type: 'string' },
            role: { type: 'string', example: 'admin' },
          },
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'admin@luulsolutions.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'ChangeMe123!',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Logged in successfully' },
            data: {
              type: 'object',
              properties: {
                token: { type: 'string' },
                user: { $ref: '#/components/schemas/AuthUser' },
              },
            },
          },
        },
        Profile: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            name: { type: 'string', example: 'Yasmin Ahmed' },
            role: { type: 'string', example: 'Frontend Developer' },
            email: { type: 'string', format: 'email', example: 'yasmin@example.com' },
            company: { type: 'string', example: 'Luul Solutions' },
            companyUrl: {
              type: 'string',
              format: 'uri',
              example: 'https://luulsolutions.com',
            },
            location: { type: 'string', example: 'Somalia' },
            year: { type: 'string', example: '2025–2026' },
            about: { type: 'string', example: 'Frontend developer building modern web apps.' },
            skills: {
              type: 'array',
              items: { type: 'string' },
              example: ['React', 'TypeScript', 'Tailwind CSS'],
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ProfileInput: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            role: { type: 'string' },
            email: { type: 'string', format: 'email' },
            company: { type: 'string' },
            companyUrl: { type: 'string', format: 'uri' },
            location: { type: 'string' },
            year: { type: 'string' },
            about: { type: 'string' },
            skills: { type: 'array', items: { type: 'string' } },
          },
        },
        Project: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            title: { type: 'string', example: 'Hospital Dashboard' },
            year: { type: 'string', example: '2025' },
            role: { type: 'string', example: 'Frontend Developer' },
            summary: { type: 'string', example: 'Patient management UI.' },
            stack: {
              type: 'array',
              items: { type: 'string' },
              example: ['React', 'TypeScript'],
            },
            featured: { type: 'boolean', example: true },
            order: { type: 'number', example: 1 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ProjectInput: {
          type: 'object',
          required: ['title', 'year', 'role', 'summary'],
          properties: {
            title: { type: 'string' },
            year: { type: 'string' },
            role: { type: 'string' },
            summary: { type: 'string' },
            stack: { type: 'array', items: { type: 'string' } },
            featured: { type: 'boolean' },
            order: { type: 'number' },
          },
        },
        Hobby: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            title: { type: 'string', example: 'Photography' },
            summary: { type: 'string', example: 'Capturing everyday moments.' },
            order: { type: 'number', example: 1 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        HobbyInput: {
          type: 'object',
          required: ['title', 'summary'],
          properties: {
            title: { type: 'string' },
            summary: { type: 'string' },
            order: { type: 'number' },
          },
        },
        Contact: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            name: { type: 'string', example: 'Jane Doe' },
            email: { type: 'string', format: 'email', example: 'jane@example.com' },
            message: {
              type: 'string',
              example: 'I would like to collaborate on a project.',
            },
            status: {
              type: 'string',
              enum: ['new', 'read', 'archived'],
              example: 'new',
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ContactInput: {
          type: 'object',
          required: ['name', 'email', 'message'],
          properties: {
            name: { type: 'string', maxLength: 100 },
            email: { type: 'string', format: 'email' },
            message: {
              type: 'string',
              minLength: 10,
              maxLength: 2000,
              description: 'Must be at least 10 characters',
            },
          },
        },
      },
      parameters: {
        MongoId: {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: 'MongoDB document ObjectId',
        },
      },
    },
    paths: {
      '/api/health': {
        get: {
          tags: ['Health'],
          summary: 'Health check',
          responses: {
            200: {
              description: 'API is running',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: {
                        type: 'string',
                        example: 'Portfolio API is running',
                      },
                      mongodb: { type: 'string', example: 'connected' },
                      year: { type: 'string', example: '2025–2026' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      '/api/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Admin login',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/LoginInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Login successful',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/LoginResponse' },
                },
              },
            },
            401: {
              description: 'Invalid credentials',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/auth/me': {
        get: {
          tags: ['Auth'],
          summary: 'Current admin user',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Current user',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/AuthUser' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/profile': {
        get: {
          tags: ['Profile'],
          summary: 'Get profile',
          responses: {
            200: {
              description: 'Profile retrieved',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Profile' },
                    },
                  },
                },
              },
            },
            404: {
              description: 'Profile not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
        put: {
          tags: ['Profile'],
          summary: 'Update profile',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ProfileInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Profile updated',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Profile' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/projects': {
        get: {
          tags: ['Projects'],
          summary: 'List projects',
          responses: {
            200: {
              description: 'Projects list',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Project' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          tags: ['Projects'],
          summary: 'Create project',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ProjectInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Project created',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Project' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/projects/{id}': {
        get: {
          tags: ['Projects'],
          summary: 'Get project by ID',
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          responses: {
            200: {
              description: 'Project found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Project' },
                    },
                  },
                },
              },
            },
            404: {
              description: 'Project not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
        put: {
          tags: ['Projects'],
          summary: 'Update project',
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ProjectInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Project updated',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Project' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
            404: {
              description: 'Project not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
        delete: {
          tags: ['Projects'],
          summary: 'Delete project',
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          responses: {
            200: {
              description: 'Project deleted',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Project deleted' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
            404: {
              description: 'Project not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/hobbies': {
        get: {
          tags: ['Hobbies'],
          summary: 'List hobbies',
          responses: {
            200: {
              description: 'Hobbies list',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Hobby' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          tags: ['Hobbies'],
          summary: 'Create hobby',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HobbyInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Hobby created',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Hobby' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/hobbies/{id}': {
        get: {
          tags: ['Hobbies'],
          summary: 'Get hobby by ID',
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          responses: {
            200: {
              description: 'Hobby found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Hobby' },
                    },
                  },
                },
              },
            },
            404: {
              description: 'Hobby not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
        put: {
          tags: ['Hobbies'],
          summary: 'Update hobby',
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HobbyInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Hobby updated',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Hobby' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
            404: {
              description: 'Hobby not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
        delete: {
          tags: ['Hobbies'],
          summary: 'Delete hobby',
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          responses: {
            200: {
              description: 'Hobby deleted',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Hobby deleted' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'Unauthorized',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
            404: {
              description: 'Hobby not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/contact': {
        get: {
          tags: ['Contact'],
          summary: 'List contact messages',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Messages list',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Contact' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          tags: ['Contact'],
          summary: 'Send contact message',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ContactInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Message received',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: {
                        type: 'string',
                        example: 'Message received successfully',
                      },
                      data: { $ref: '#/components/schemas/Contact' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Validation error',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/api/contact/{id}': {
        get: {
          tags: ['Contact'],
          summary: 'Get contact message by ID',
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: '#/components/parameters/MongoId' }],
          responses: {
            200: {
              description: 'Message found',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      data: { $ref: '#/components/schemas/Contact' },
                    },
                  },
                },
              },
            },
            404: {
              description: 'Message not found',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
    },
  },
  // Keep apis empty — paths are defined above. Add route files here later if you prefer JSDoc annotations.
  apis: [],
}

export const swaggerSpec = swaggerJsdoc(options)
