const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/v1/auth", require("./auth.routes"));
app.use("/api/v1/tasks", require("./task.routes"));

module.exports = app;