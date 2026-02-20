const express = require("express");
const router = express.Router();
const taskController = require("./task.controllers");
const authMiddleware = require("./auth.middleware");

router.post("/", authMiddleware, taskController.createTask);
router.get("/", authMiddleware, taskController.getTasks);

module.exports = router;