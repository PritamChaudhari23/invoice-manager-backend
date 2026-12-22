const swaggerJsdoc = require("swagger-jsdoc");

const PORT = process.env.PORT || 8000;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Invoice Manager API",
      version: "1.0.0",
      description: "API documentation for the Invoice Manager backend",
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: "Development server",
      },
    ],
    tags: [
      {
        name: "Users",
        description: "User management APIs",
      },
      {
        name: "Auth",
        description: "Authentication APIs",
      },
      {
        name: "Invoices",
        description: "Invoice management APIs",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        InvoiceInput: {
          type: "object",
          required: [
            "clientName",
            "amount",
            "service",
            "paymentMethod",
            "invoiceDate",
          ],
          properties: {
            clientName: { type: "string", example: "Acme Corporation" },
            amount: { type: "number", example: 1250.5 },
            service: { type: "string", example: "Web development" },
            paymentMethod: { type: "string", example: "Bank transfer" },
            invoiceDate: {
              type: "string",
              format: "date",
              example: "2026-12-22",
            },
            isPaid: { type: "boolean", example: false },
          },
        },
        Invoice: {
          type: "object",
          properties: {
            _id: { type: "string", example: "507f1f77bcf86cd799439011" },
            id: { type: "string", example: "507f1f77bcf86cd799439011" },
            clientName: { type: "string", example: "Acme Corporation" },
            amount: { type: "number", example: 1250.5 },
            service: { type: "string", example: "Web development" },
            paymentMethod: { type: "string", example: "Bank transfer" },
            invoiceDate: {
              type: "string",
              format: "date-time",
              example: "2026-12-22T00:00:00.000Z",
            },
            isPaid: { type: "boolean", example: false },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        LoginInput: {
          type: "object",
          required: ["username", "password"],
          properties: {
            username: { type: "string", example: "pritam" },
            password: {
              type: "string",
              format: "password",
              example: "strongPassword123",
            },
          },
        },
        SignupInput: {
          type: "object",
          required: ["name", "surname", "email", "username", "password"],
          properties: {
            name: { type: "string", example: "Pritam" },
            surname: { type: "string", example: "Chaudhari" },
            email: {
              type: "string",
              format: "email",
              example: "pritam@example.com",
            },
            username: { type: "string", example: "pritam" },
            password: {
              type: "string",
              format: "password",
              example: "strongPassword123",
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/**/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
