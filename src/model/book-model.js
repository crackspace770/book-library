const dbPool = require("../config/database.js");

const bookQuery = require("../query/book-query.js");


////////////////////////////////////////////////////////

const addBook = (body) => {

    const SQLQuery = `
        INSERT INTO book
        (
            title,
            description,
            id_publisher,
            published_year,
            isbn,
            stock,
            cover_image,
            pages
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        body.title,
        body.description,
        body.publisherId,
        body.publishedYear,
        body.isbn,
        body.stock,
        body.coverImage,
        body.pages
    ]);

}

const updateBook = (id, body) =>{


    const SQLQuery = `
        UPDATE book
        SET
            title = ?,
            description = ?,
            id_publisher = ?,
            published_year = ?,
            isbn = ?,
            stock = ?,
            cover_image = ?,
            pages = ?
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [
        body.title,
        body.description,
        body.publisherId,
        body.publishedYear,
        body.isbn,
        body.stock,
        body.coverImage,
        body.pages,
        id
    ]);

}

//delete book author
const deleteBookAuthor = (bookId) =>{

    const SQLQuery = `
        DELETE FROM book_author
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [bookId]);

}


//delete book genre
const deleteBookGenre = (bookId) =>{

    const SQLQuery = `
        DELETE FROM book_genre
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [bookId]);

}


const checkBookByID = (id) =>{

    const SQLQuery = `
    SELECT id_book
    FROM book
    WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [id]);

}


const getBookByISBNExceptId = (isbn, id) => {

    const SQLQuery = `
        SELECT *
        FROM book
        WHERE isbn = ? 
        AND id_book <> ?
    
    `;

    return dbPool.execute(SQLQuery, [isbn, id]);

}


//update book code
const updateBookCode = (id, code) => {

    const SQLQuery = `
        UPDATE book
        SET code_book = ?
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [
        code,
        id
    ]);

}


//tambah author bersifat multiple, jadi harus ada table relasi book_author
const addBookAuthor = (bookId, authorId) => {

    const SQLQuery = `
        INSERT INTO book_author
        (
            id_book,
            id_author
        )
        VALUES (?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        bookId,
        authorId
    ]);

}


//tambah genre bersifat multiple, jadi harus ada table relasi book_genre
const addBookGenre = (bookId, genreId) => {

    const SQLQuery = `
        INSERT INTO book_genre
        (
            id_book,
            genre_id
        )
        VALUES (?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        bookId,
        genreId
    ]);

}

//cek isbn
const getBookByISBN = (isbn) => {

    const SQLQuery = `
        SELECT *
        FROM book
        WHERE isbn = ?
    `;

    return dbPool.execute(SQLQuery, [isbn]);

}

//filtering

const getAllBook = () => {

   const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}

        ${bookQuery.BOOK_GROUP_BY}
    `;

    return dbPool.execute(SQLQuery);

}


const getBookById = (id) => {

    const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}
        WHERE b.id_book = ?
        ${bookQuery.BOOK_GROUP_BY}
    `;
    return dbPool.execute(SQLQuery, [id]);

}


const getBookByPublisher = (publisherId) => {

    const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}

        WHERE b.id_publisher = ?

        ${bookQuery.BOOK_GROUP_BY}
    `;

    return dbPool.execute(SQLQuery, [publisherId]);

}

const getBookByGenre = (genreId) => {

    const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}

        WHERE g.genre_id = ?

        ${bookQuery.BOOK_GROUP_BY}
    `;

    return dbPool.execute(SQLQuery, [genreId]);

}


module.exports = {
    getAllBook,
    getBookById,
    addBook,

    updateBook,
    deleteBookAuthor,
    deleteBookGenre,
    checkBookByID,
    getBookByISBNExceptId,

    updateBookCode,
    addBookAuthor,
    addBookGenre,
    getBookByISBN,

    getBookByPublisher,
    getBookByGenre

    
}