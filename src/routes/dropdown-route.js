const express = require("express");
const DropdownController = require("../controller/dropdown-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");


router.post("/add-publisher", authorize([1, 2], [1]), DropdownController.addPublisher);

router.get("/all-publishers", DropdownController.getPublisher);

router.get("/all-genres", DropdownController.getGenres);

router.get("/all-authors", DropdownController.getBookAuthor);

router.post("/add-author", authorize([1, 2], [1]), upload.none(), DropdownController.addAuthor);

router.post("/add-genre", authorize([1, 2], [1]), upload.none(), DropdownController.addGenre);

module.exports = router;