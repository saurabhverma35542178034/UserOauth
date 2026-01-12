const express = require('express');
const router = express.Router();
const { signup, login, alluser } = require("../services/user.service");
const logger = require('../utils/logger');
const checker = require('../middleware/check');


router.post("/signup", signup);
router.post("/login", login);
router.get("/alluser", alluser);


module.exports = router;