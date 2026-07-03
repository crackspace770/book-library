const express = require("express");
const BookController = require("../controller/book-controller.js");
const router = express.Router();


router.get("/all-books", BookController.getAllBook);

router.post("/book-detail", BookController.getBookById);

router.post("/add-book", BookController.addBook);

router.post("/update-book", BookController.updateBook);

router.post("/get-books-by-publisher", BookController.getBookByPublisher);


module.exports = router;