const dbPool = require("../config/database.js");

const getTotalUsers = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM users
    `);

}

const getTotalBooks = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM book
    `);

}

const getAvailableBooks = () => {

    return dbPool.execute(`
        SELECT SUM(stock) AS total
        FROM book
    `);

}

const getBorrowedBooks = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM borrow_detail bd
        INNER JOIN borrow b
            ON bd.id_borrow = b.id_borrow
        WHERE b.status = 'BORROWED'
    `);

}

const getActiveBorrow = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM borrow
        WHERE status='BORROWED'
    `);

}

const getReturnedBorrow = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM borrow
        WHERE status='RETURNED'
    `);

}

const getOverdueBorrow = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM borrow
        WHERE status='BORROWED'
        AND due_date < CURDATE()
    `);

}

const getTotalPublisher = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM publisher
    `);

}

const getTotalAuthor = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM author
    `);

}

const getTotalGenre = () => {

    return dbPool.execute(`
        SELECT COUNT(*) AS total
        FROM genre
    `);

}


module.exports = {

    getTotalUsers,
    getTotalBooks,
    getTotalGenre,
    getTotalPublisher,
    getTotalAuthor,
    getAvailableBooks,
    getActiveBorrow,  
    getBorrowedBooks,
    getOverdueBorrow,
    getReturnedBorrow,
    

}