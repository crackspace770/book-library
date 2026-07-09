const express = require("express");
const BorrowController = require("../controller/borrow-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");

router.post("/borrow", authorize([1,2], [1]), upload.none,BorrowController.addBorrow);


module.exports = router;