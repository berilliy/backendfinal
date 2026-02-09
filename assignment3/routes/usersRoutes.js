var express = require("express")

const userController = require("../controllers/userController.js");

const router = express.Router();

// USER TAB

router.post('/register', userController.register)
router.post('/login', userController.login)

module.exports = router;