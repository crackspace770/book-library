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


const getBorrowPagination = (limit, offset, keyword = "") => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    keyword = String(keyword ?? "").trim();

    const search = `%${keyword}%`;

    const SQLQuery = `
        ${borrowQuery.BORROW_SELECT}

        WHERE
            ? = ''
            OR br.code_borrow LIKE ?
            OR u.name LIKE ?
            OR br.status LIKE ?
            OR b.code_book LIKE ?
            OR b.title LIKE ?

        ${borrowQuery.BORROW_GROUP_BY}
        ${borrowQuery.BORROW_ORDER_BY}

        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search,
        search,
        search,
        search
    ]);
};

const countBorrowPagination = (keyword = "") => {

    keyword = String(keyword ?? "").trim();

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT COUNT(DISTINCT br.id_borrow) AS total

        FROM borrow br

        LEFT JOIN users u
            ON br.id_user = u.id_user

        LEFT JOIN borrow_detail bd
            ON br.id_borrow = bd.id_borrow

        LEFT JOIN book b
            ON bd.id_book = b.id_book

        WHERE
            ? = ''
            OR br.code_borrow LIKE ?
            OR u.name LIKE ?
            OR br.status LIKE ?
            OR b.code_book LIKE ?
            
    `;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search,
        search,
        search
        
    ]);

};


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


//edit when borrow

const extendBorrow = (borrowId, dueDate) =>{

    const SQLQuery = `
    UPDATE borrow
    SET due_date = ?
    WHERE id_borrow = ?
    `;

    return dbPool.execute(SQLQuery,[
        dueDate,
        borrowId
    ])


}

const deleteBorrowDetail = (borrowId, bookId) => {

    const SQLQuery = `
    DELETE FROM borrow_detail
    WHERE id_borrow = ?
    AND id_book = ?
    `

    return dbPool.execute(SQLQuery,[
       borrowId, 
       bookId 
    ]);
}

const checkBorrowDetail = (borrowId, bookId) =>{

    const SQLQuery = `
    SELECT id_book
    FROM borrow_detail
    WHERE id_borrow = ?
    AND id_book = ?
    `;

    return dbPool.execute(SQLQuery,[

        borrowId,
        bookId
    ])

}

const countBorrowBook = (borrowId) =>{

    const SQLQuery = `
    SELECT COUNT(*) AS total
    FROM borrow_detail
    WHERE id_borrow = ?
    `

    return dbPool.execute(SQLQuery,[
        borrowId
    ])

}

const addBorrowBook = (borrowId, bookId) => {

    const SQLQuery = `
        INSERT INTO borrow_detail
        (
            id_borrow,
            id_book
        )
        VALUES (?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        borrowId,
        bookId
    ]);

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

    getBorrowPagination,
    countBorrowPagination,

    updateBorrowCode,
    addBorrowDetail,
    checkUser,
    checkBook,
    decreaseBookStock,

    extendBorrow,
    deleteBorrowDetail,
    checkBorrowDetail,
    countBorrowBook,
    addBorrowBook


}