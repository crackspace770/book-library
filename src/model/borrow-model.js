const dbPool = require("../config/database.js");
const borrowQuery = require("../query/borrow-query.js");

//select

const selectBorrow = () =>{
    const SQLQuery = `
    ${borrowQuery.BORROW_SELECT}
    ${borrowQuery.BORROW_GROUP_BY}
    ${borrowQuery.BORROW_ORDER_BY}
    `;

    return dbPool.execute(SQLQuery);

}


const selectBorrowByIdBorrow = (idBorrow) =>{
    const SQLQuery = `
    ${borrowQuery.BORROW_SELECT}
     WHERE br.id_borrow = ?
    ${borrowQuery.BORROW_GROUP_BY}
    ${borrowQuery.BORROW_ORDER_BY}
   
    `;

    return dbPool.execute(SQLQuery, [idBorrow]);

}


const selectBorrowByIdUser = (idUser) =>{
    const SQLQuery = `
    ${borrowQuery.BORROW_SELECT}
    WHERE br.id_user = ?
    ${borrowQuery.BORROW_GROUP_BY}
    ${borrowQuery.BORROW_ORDER_BY}
    WHERE br.id_user = ?
    `;

    return dbPool.execute(SQLQuery, [idUser]);

}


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

///////return////////////////////

const checkBorrowById = (borrowId) => {

    const SQLQuery = `
        SELECT
            id_borrow,
            status
        FROM borrow
        WHERE id_borrow = ?
    `;

    return dbPool.execute(SQLQuery, [borrowId]);

}


const getBorrowBooks = (borrowId) => {

    const SQLQuery = `
        SELECT
            id_book
        FROM borrow_detail
        WHERE id_borrow = ?
    `;

    return dbPool.execute(SQLQuery, [borrowId]);

}

const increaseBookStock = (bookId) => {

    const SQLQuery = `
        UPDATE book
        SET stock = stock + 1
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [bookId]);

}

const returnBorrow = (borrowId) => {

    const SQLQuery = `
        UPDATE borrow
        SET
            status = 'RETURNED',
            returned_date = NOW()
        WHERE id_borrow = ?
    `;

    return dbPool.execute(SQLQuery, [borrowId]);

}


module.exports = {
    addBorrow,
    selectBorrow,
    selectBorrowByIdBorrow,
    selectBorrowByIdUser,

    checkBorrowById,
    getBorrowBooks,
    increaseBookStock,
    returnBorrow,


    updateBorrowCode,
    addBorrowDetail,
    checkUser,
    checkBook,
    decreaseBookStock


}