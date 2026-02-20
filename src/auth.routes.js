const express = require("express");
const router = express.Router();

// IMPORTANT: same-folder import
const authController = require("./auth.controllers");

router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;