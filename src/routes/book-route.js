const express = require("express");
const BookController = require("../controller/book-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");



router.post("/all-books", BookController.getAllBook);

router.post("/book-detail", upload.none(), BookController.getBookById);

router.post("/add-book", upload.single("coverImage"), BookController.addBook);

router.post("/update-book", upload.single("coverImage"), BookController.updateBook);

router.post("/get-books-by-publisher", upload.none(), BookController.getBookByPublisher);

router.post("/get-books-by-genre",  upload.none(), BookController.getBookByGenre);


module.exports = router;