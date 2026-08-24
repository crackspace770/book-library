const express = require("express");
const DropdownController = require("../controller/dropdown-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");
const auth = require("../middleware/auth.js");



router.post("/add-publisher", auth, authorize([1, 2], [1]), DropdownController.addPublisher);
router.post("/add-author", auth, authorize([1, 2], [1]), upload.none(), DropdownController.addAuthor);
router.post("/add-genre", auth, authorize([1, 2], [1]), upload.none(), DropdownController.addGenre);

router.post(
    "/publisher-pagination",
    auth,
    authorize([1, 2], [1]),
    upload.none(),
    DropdownController.getPublisherPagination
);

router.post(
    "/author-pagination",
    auth,
    authorize([1, 2], [1]),
    upload.none(),
    DropdownController.getAuthorPagination
);

router.post(
    "/genre-pagination",
    auth,
    authorize([1, 2], [1]),
    upload.none(),
    DropdownController.getGenrePagination
);

router.get("/all-publishers", DropdownController.getPublisher);
router.get("/all-genres", DropdownController.getGenres);
router.get("/all-authors", DropdownController.getBookAuthor);

router.post("/update-publisher", DropdownController.updatePublisher);
router.post("/update-author", DropdownController.updateAuthor);
router.post("/update-genre", DropdownController.updateGenre)


module.exports = router;