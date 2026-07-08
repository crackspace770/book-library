const express = require("express");
const DropdownController = require("../controller/dropdown-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");


router.post("/add-publisher", DropdownController.addPublisher);
router.get("/all-publishers", DropdownController.getPublisher);

router.get("/all-genres", DropdownController.getGenres);

router.get("/all-authors", DropdownController.getBookAuthor);

router.post("/add-author", upload.none(), DropdownController.addAuthor);

router.post("/add-genre", upload.none(), DropdownController.addGenre);

module.exports = router;