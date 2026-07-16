const BorrowModel = require("../model/borrow-model.js");

//get borrow
const getBorrow = async (req, res) =>{


    try{

        const[data] = await BorrowModel.selectBorrow();


         if(data.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No borrow found"
            })
        }

        data.forEach(item => {

        item.book_ids = item.book_ids
            ? item.book_ids.split(",").map(Number)
            : [];

        item.book_codes = item.book_codes
            ? item.book_codes.split(",")
            : [];

        item.book_titles = item.book_titles
            ? item.book_titles.split(",")
            : [];

        item.book_covers = item.book_covers
            ? item.book_covers.split(",")
            : [];

        item.book_isbns = item.book_isbns
            ? item.book_isbns.split(",")
            : [];

        });

        return res.status(200).json({

            success: true,
            message: "Get all borrow",
            data: data

        })



    }catch(err) {

        return res.status(500).json({
            success:false,
            message:"error getting borrow",
            error: err.message
        })

    }

}

const getBorrowByIdBorrow = async (req, res) => {

    const { id } = req.body;

    if (!id) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID is required"
        });
    }

    try {

        const [data] = await BorrowModel.selectBorrowByIdBorrow(id);

        if (data.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow not found"
            });
        }

        const borrow = data[0];

        borrow.book_ids = borrow.book_ids
            ? borrow.book_ids.split(",").map(Number)
            : [];

        borrow.book_codes = borrow.book_codes
            ? borrow.book_codes.split(",")
            : [];

        borrow.book_titles = borrow.book_titles
            ? borrow.book_titles.split(",")
            : [];

        borrow.book_covers = borrow.book_covers
            ? borrow.book_covers.split(",")
            : [];

        borrow.book_isbns = borrow.book_isbns
            ? borrow.book_isbns.split(",")
            : [];

        return res.status(200).json({
            success: true,
            message: "Get borrow by ID",
            data: borrow
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error getting borrow by ID",
            error: err.message
        });

    }

};

const getBorrowByIdUser = async (req, res) => {

    const { id } = req.body;

    if (!id) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID is required"
        });
    }

    try {

        const [data] = await BorrowModel.selectBorrowByIdUser(id);

        if (data.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow not found"
            });
        }

        const borrow = data[0];

        borrow.book_ids = borrow.book_ids
            ? borrow.book_ids.split(",").map(Number)
            : [];

        borrow.book_codes = borrow.book_codes
            ? borrow.book_codes.split(",")
            : [];

        borrow.book_titles = borrow.book_titles
            ? borrow.book_titles.split(",")
            : [];

        borrow.book_covers = borrow.book_covers
            ? borrow.book_covers.split(",")
            : [];

        borrow.book_isbns = borrow.book_isbns
            ? borrow.book_isbns.split(",")
            : [];

        return res.status(200).json({
            success: true,
            message: "Get borrow by ID",
            data: borrow
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error getting borrow by ID",
            error: err.message
        });

    }

};


//add borrow
const addBorrow = async(req, res) =>{

    const {
        userId,
        borrowDate,
        dueDate,
        notes,
        createdBy,
        books

    } = req.body
    
    //validation
    if(
        !userId ||
        !borrowDate ||
        !dueDate ||
        !createdBy ||
        !books
    ) {

        return res.status(400).json({
            success:false,
            message:"User, borrow date, due date, created by and books are required"

        })
    }

    try{

        const [user] = await BorrowModel.checkUser(userId);

        //cek user
        if(user.length === 0) {
            return res.status(404).json({
                success:false,
                message:"User not found"
            })

        }

        //cek buku
        for(const bookId of books) {
            const [book] = await BorrowModel.checkBook(bookId);

            if(book.length === 0) {
                return res.status(404).json({
                    success:false,
                    message: `Book ID ${bookId} not found`
                })
            }

            if(book[0].stock <= 0) {
                return res.status(400).json({
                    success: false,
                    message: `Book ID ${bookId} out of stock`
                })
            }

        }

        //insert borrow
        const [result] = await BorrowModel.addBorrow({
            userId,
            borrowDate,
            dueDate,
            notes: notes ?? null,
            createdBy
        });

        const borrowId = result.insertId;
        //generate code borrow id

        const codeBorrow = `BR${String(borrowId).padStart(4, "0")}`;

        await BorrowModel.updateBorrowCode(
            borrowId,
            codeBorrow
        )

        //insert detail
        for (const bookId of books) {
            await BorrowModel.addBorrowDetail(
                borrowId,
                bookId
            )

             await BorrowModel.decreaseBookStock(
                bookId
            );

        }

        return res.status(201).json({
            success: true,
            message:"Borrow Success",
                data: {
                id: borrowId,
                code: codeBorrow,
                userId,
                borrowDate,
                dueDate,
                notes,
                createdBy,
                books
            }

        })

    }catch(err) {
        return res.status(500).json({
            success:false,
            message: "Error adding borrow",
            error: err.message
        })

    }

}

//////return borrow///////

const returnBook = async (req, res) =>{

 const { borrowId } = req.body;

    if (!borrowId) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID is required"
        });
    }

    try {

        //cek transaksi
        const [borrow] = await BorrowModel.checkBorrowById(borrowId);

        if (borrow.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow transaction not found"
            });
        }

        // sudah dikembalikan?
        if (borrow[0].status === "RETURNED") {
            return res.status(400).json({
                success: false,
                message: "Book has already been returned"
            });
        }

        // ambil semua buku yang dipinjam
        const [books] = await BorrowModel.getBorrowBooks(borrowId);

        // kembalikan stok
        for (const book of books) {
            await BorrowModel.increaseBookStock(book.id_book);
        }

        // update status borrow
        await BorrowModel.returnBorrow(borrowId);

        return res.status(200).json({
            success: true,
            message: "Book returned successfully",
            data: {
                borrowId,
                totalBooks: books.length
            }
        });


    } catch(err) {

        return res.status(500).json({

            success:false,
            message : "Error returning book",
            error: err.message

        })

    }


}

///edit when borrowing

const extendBorrow = async (req, res) => {

    const {
        borrowId,
        dueDate
    } = req.body;

    if (!borrowId || !dueDate) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID and due date are required"
        });
    }

    try {

        const [borrow] = await BorrowModel.checkBorrowById(borrowId);

        if (borrow.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow not found"
            });
        }

        if (borrow[0].status === "RETURNED") {
            return res.status(400).json({
                success: false,
                message: "Borrow already returned"
            });
        }

        await BorrowModel.extendBorrow(
            borrowId,
            dueDate
        );

        return res.status(200).json({
            success: true,
            message: "Borrow extended successfully",
            data: {
                borrowId,
                dueDate
            }
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error extending borrow",
            error: err.message
        });

    }

};

const addBookToBorrow = async (req, res) => {

    const {
        borrowId,
        books
    } = req.body;

    if (!borrowId || !books) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID and books are required"
        });
    }

    try {

        const [borrow] = await BorrowModel.checkBorrowById(borrowId);

        if (borrow.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow not found"
            });
        }

        if (borrow[0].status === "RETURNED") {
            return res.status(400).json({
                success: false,
                message: "Borrow already returned"
            });
        }

        for (const bookId of books) {

            const [book] = await BorrowModel.checkBook(bookId);

            if (book.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `Book ID ${bookId} not found`
                });
            }

            if (book[0].stock <= 0) {
                return res.status(400).json({
                    success: false,
                    message: `Book ID ${bookId} out of stock`
                });
            }

            const [exist] = await BorrowModel.checkBorrowDetail(
                borrowId,
                bookId
            );

            if (exist.length > 0) {
                continue;
            }

            await BorrowModel.addBorrowBook(
                borrowId,
                bookId
            );

            await BorrowModel.decreaseBookStock(
                bookId
            );

        }

        return res.status(200).json({
            success: true,
            message: "Book added successfully"
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error adding book",
            error: err.message
        });

    }

};

const returnPartialBook = async (req, res) => {

    const {
        borrowId,
        books
    } = req.body;

    if (!borrowId || !books) {
        return res.status(400).json({
            success: false,
            message: "Borrow ID and books are required"
        });
    }

    try {

        const [borrow] = await BorrowModel.checkBorrowById(
            borrowId
        );

        if (borrow.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Borrow not found"
            });
        }

        if (borrow[0].status === "RETURNED") {
            return res.status(400).json({
                success: false,
                message: "Borrow already returned"
            });
        }

        for (const bookId of books) {

            const [detail] = await BorrowModel.checkBorrowDetail(
                borrowId,
                bookId
            );

            if (detail.length === 0) {
                continue;
            }

            await BorrowModel.deleteBorrowDetail(
                borrowId,
                bookId
            );

            await BorrowModel.increaseBookStock(
                bookId
            );

        }

        const [[count]] = await BorrowModel.countBorrowBook(
            borrowId
        );

        if (count.total === 0) {

            await BorrowModel.returnBorrow(
                borrowId
            );

        }

        return res.status(200).json({
            success: true,
            message: "Partial return success"
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error returning books",
            error: err.message
        });

    }

};

module.exports = {
    getBorrow,
    getBorrowByIdBorrow,
    getBorrowByIdUser,
    addBorrow,
    returnBook,

    extendBorrow,
    addBookToBorrow,
    returnPartialBook

}