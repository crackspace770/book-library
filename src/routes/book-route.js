const express = require("express");
const BookController = require("../controller/book-controller.js");
const router = express.Router();


router.get("/all-books", BookController.getAllBook);

router.post("/add-book", BookController.addBook);

// router.post("/add-publisher", BookController.addPublisher);
// router.get("/all-publishers", BookController.getPublisher);

// router.get("/all-genres", BookController.getGenres);

// router.get("/all-authors", BookController.getBookAuthor);

// router.post("/add-author", BookController.addAuthor);

// router.post("/add-genre", BookController.addGenre);

module.exports = router;