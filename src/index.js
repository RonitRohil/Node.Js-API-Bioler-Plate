const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const routes = require("./routes/index");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api", routes);

app.use(errorHandler);

console.log("App initialized");

module.exports = app;
