const BorrowModel = require("../model/borrow-model.js");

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

module.exports = {
    addBorrow

}