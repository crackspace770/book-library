const express = require("express");
const UserController = require("../controller/user-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");

router.post("/get-all-users", authorize([1, 2], [1]), UserController.getAllUser);

router.post("/create-user", upload.none(), UserController.createUser);

router.post("/register", upload.none(), UserController.registerUser);

router.get("/get-user-level", UserController.getUserLevel);

router.get("/get-user-group", UserController.getUserGroup);

router.post("/login", upload.none(), UserController.loginUser);


router.post("/update-user", upload.none(), UserController.updateUser);

router.post("/delete-user", upload.none(), UserController.deleteUser);

module.exports = router;