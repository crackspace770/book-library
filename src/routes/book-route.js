const express = require("express");
const BookController = require("../controller/book-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");
const auth = require("../middleware/auth.js");


router.post("/all-books", upload.none(),  BookController.getAllBook);

router.post("/book-detail", upload.none(), BookController.getBookById);

router.post("/delete-book", auth, authorize([1, 2], [1]), upload.none(), BookController.deleteBook);

router.post("/add-book", auth, authorize([1, 2], [1]), upload.single("coverImage"), BookController.addBook);

router.post("/update-book", auth, authorize([1, 2], [1]), upload.single("coverImage"), BookController.updateBook);

router.post("/get-books-by-publisher", upload.none(), BookController.getBookByPublisher);

router.post("/get-books-by-genre",  upload.none(), BookController.getBookByGenre);


module.exports = router;