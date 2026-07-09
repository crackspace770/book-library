const dbPool = require("../config/database.js");


//tambah transaksi peminjaman
const addBorrow = (body) =>{


    const SQLQuery = `
    INSERT INTO borrow
    (
    id_user,
    borrow_date,
    due_date,
    notes,
    created_by
    
    )
    VALUES(?, ?, ?, ?, ?)
    `;

    return dbPool.execute(SQLQuery,[
        body.userId,
        body.borrowDate,
        body.dueDate,
        body.notes,
        body.createdBy
    ]);

}

//update kode peminjaman
const updateBorrowCode = (id, code) =>{

    const SQLQuery = `
    
    UPDATE borrow
    SET code_borrow = ?
    WHERE id_borrow = ?
    `

    return dbPool.execute(SQLQuery, [
       code,
       id 
    ]);

}


const addBorrowDetail = (borrowId, bookId) =>{

    const SQLQuery = `
    INSERT INTO borrow_detail
    (
        id_borrow,
        id_book
    )
        VALUES(?, ?)
    
    `;

    return dbPool.execute(SQLQuery, [
        borrowId,
        bookId
    ]);

}

//cek user
const checkUser = (userId) =>{

    const SQLQuery = `
    Select id_user
    FROM users
    WHERE id_user =?
    
    `;

    return dbPool.execute(SQLQuery,[userId]);

}


//cek buku
const checkBook = (bookId) => {


    const SQLQuery = `
    SELECT
        id_book,
        stock
    FROM book
    WHERE id_book = ?
    
    `;

    return dbPool.execute(SQLQuery,[bookId]);
}


const decreaseBookStock = (bookId) =>{

    const SQLQuery = `
    UPDATE book
    SET stock = stock - 1
    WHERE id_book = ?
    `

    return dbPool.execute(SQLQuery, [bookId]);

}

module.exports = {
    addBorrow,
    updateBorrowCode,
    addBorrowDetail,
    checkUser,
    checkBook,
    decreaseBookStock


}