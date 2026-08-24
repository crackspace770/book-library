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

//delete book
const deleteBook = (bookId) =>{

    const SQLQuery = `
        DELETE FROM book
        WHERE id_book = ?
    `;

    return dbPool.execute(SQLQuery, [bookId]);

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

const getAllBook = (limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));


    const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}

        ${bookQuery.BOOK_GROUP_BY}

        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.query(SQLQuery);

}

const searchBooks = (keyword, limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    const search = `%${keyword}%`;

    const SQLQuery = `
        ${bookQuery.BOOK_SELECT_QUERY}

        WHERE
            b.title LIKE ?
            OR b.code_book LIKE ?
            OR b.isbn LIKE ?
            OR p.name_publisher LIKE ?
            OR p.code_publisher LIKE ?

        ${bookQuery.BOOK_GROUP_BY}

        LIMIT ${limit}
        OFFSET ${offset}
        `;

    return dbPool.execute(SQLQuery, [search, search, search, search, search]);

}

const countSearchBooks = (keyword) => {

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT COUNT(DISTINCT b.id_book) AS total
        FROM book b

        LEFT JOIN publisher p
            ON b.id_publisher = p.id_publisher

        WHERE
            b.title LIKE ?
            OR b.code_book LIKE ?
            OR b.isbn LIKE ?
            OR p.name_publisher LIKE ?
            OR p.code_publisher LIKE ?
    `;

    return dbPool.execute(SQLQuery, [
        search,
        search,
        search,
        search,
        search
    ]);
}

const countBooks = () => {

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM book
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
    countBooks,

    searchBooks,
    countSearchBooks,
    
    getBookById,
    addBook,
    updateBook,
    deleteBook,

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