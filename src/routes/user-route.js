const express = require("express");
const UserController = require("../controller/user-controller.js");
const router = express.Router();

router.get("/get", UserController.getAllUser);

router.post("/register", UserController.createUser);

router.post("/login", UserController.loginUser);

router.post("/update-user", UserController.updateUser);

router.post("/delete-user", UserController.deleteUser);

module.exports = router;