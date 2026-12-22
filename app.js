require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");

const invoiceRoutes = require("./src/routes/invoiceRoutes");
const userRoutes = require("./src/routes/userRoutes");
const errorHandler = require("./src/middlewares/errorHandler");
const swaggerSpec = require("./src/config/swagger");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Open this URL in a browser to view the generated OpenAPI JSON. Copy its contents into an openapi.json file when an API tool requires a JSON import.
app.get("/openapi.json", (req, res) => {
  res.json(swaggerSpec);
});

app.get("/", (req, res) => {
  res.send("Backend live !!!");
});

app.use("/api/v1/invoice", invoiceRoutes);
app.use("/api/v1/user", userRoutes);

app.use(errorHandler);

module.exports = app;
