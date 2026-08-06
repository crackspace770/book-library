const express = require("express");
const DashboardController = require("../controller/dashboard-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");
const auth = require("../middleware/auth.js");


router.post('/all', 
    auth,
    authorize([1,2], [1]), 
    upload.none(), 
    DashboardController.getDashboard);


    module.exports = router;