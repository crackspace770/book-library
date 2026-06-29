const express = require("express");

const BookController = require("../controller/book-controller.js");

const router = express.Router();


router.get("/all-books", BookController.getAllBook);

router.post("/all-genres", BookController.getGenres);

router.post("/all-authors", BookController.getBookAuthor);

module.exports = router;