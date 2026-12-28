const express = require("express");
const { createUser, getUsers } = require("../controller/userscontroller");

const router = express.Router();

router.post("/register", createUser);
router.get("/", getUsers);

module.exports = router;