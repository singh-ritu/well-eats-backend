const express = require("express");

const router = express.Router();

const controller = require("../controllers/authcontroller.js");

router.post("/signup", controller.signup);
router.get("/user", controller.user);

module.exports = router;
