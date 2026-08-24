const express = require("express");
const BorrowController = require("../controller/borrow-controller.js");
const router = express.Router();
const upload = require("../middleware/multer.js");
const authorize = require("../middleware/auth-role.js");
const auth = require("../middleware/auth.js");

router.post(
    "/add-borrow",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.addBorrow
);


router.post(
    "/get-borrow",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.getBorrow
);

router.post(
    "/get-borrow-pagination",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.getBorrowPagination
);

router.post(
    "/get-borrow-by-idBorrow",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.getBorrowByIdBorrow 
);

router.post(
    "/get-borrow-by-idUser",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.getBorrowByIdUser 
);

router.post(
    "/return-book",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.returnBook
);

router.post(
    "/extend-borrow",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.extendBorrow
);

router.post(
    "/add-book-borrow",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.addBookToBorrow
);

router.post(
    "/return-book-partial",
    auth,
    authorize([1,2], [1]),
    upload.none(),
    BorrowController.returnPartialBook
);




module.exports = router;