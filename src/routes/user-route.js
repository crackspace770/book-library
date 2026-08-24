const express = require("express");
const UserController = require("../controller/user-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");
const auth = require("../middleware/auth.js");

router.post("/get-all-users", upload.none(), auth, authorize([1, 2], [1]), UserController.getAllUser);
router.post("/get-all-members", upload.none(),auth, authorize([1, 2], [1]), UserController.getAllUserMember);

router.post("/get-user-detail",upload.none(), UserController.getUserById);

router.post("/create-user", auth, authorize([1, 2], [1]), upload.none(), UserController.createUser);

router.post("/register", upload.none(), UserController.registerUser);

router.get("/get-user-level", UserController.getUserLevel);

router.get("/get-user-group", UserController.getUserGroup);

router.post("/login", upload.none(), UserController.loginUser);


router.post("/update-user", auth, authorize([1, 2], [1]), upload.none(), UserController.updateUser);

router.post("/delete-user",  auth, authorize([1, 2], [1]), upload.none(), UserController.deleteUser);

module.exports = router;