const dbPool = require("../config/database.js");

const getAllBook = () => {

    const SQLQuery = `
        SELECT
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,

            p.id_publisher,
            p.code_publisher,
            p.name_publisher,

            GROUP_CONCAT(DISTINCT a.name_author) AS authors,
            GROUP_CONCAT(DISTINCT g.name_genre) AS genres

        FROM book b

        LEFT JOIN publisher p
            ON b.id_publisher = p.id_publisher

        LEFT JOIN book_author ba
            ON b.id_book = ba.id_book

        LEFT JOIN author a
            ON ba.id_author = a.id_author

        LEFT JOIN book_genre bg
            ON b.id_book = bg.id_book

        LEFT JOIN genre g
            ON bg.genre_id = g.genre_id

        GROUP BY
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,
            p.id_publisher,
            p.code_publisher,
            p.name_publisher
    `;

    return dbPool.execute(SQLQuery);

}


const getBookById = (id) => {

    const SQLQuery = `
        SELECT
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,

            p.id_publisher,
            p.code_publisher,
            p.name_publisher,

            GROUP_CONCAT(DISTINCT a.name_author) AS authors,
            GROUP_CONCAT(DISTINCT g.name_genre) AS genres

        FROM book b

        LEFT JOIN publisher p
            ON b.id_publisher = p.id_publisher

        LEFT JOIN book_author ba
            ON b.id_book = ba.id_book

        LEFT JOIN author a
            ON ba.id_author = a.id_author

        LEFT JOIN book_genre bg
            ON b.id_book = bg.id_book

        LEFT JOIN genre g
            ON bg.genre_id = g.genre_id

        WHERE b.id_book = ?

        GROUP BY
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,
            p.id_publisher,
            p.code_publisher,
            p.name_publisher
    `;

    return dbPool.execute(SQLQuery, [id]);

}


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
const getBookByPublisher = (publisherId) => {

    const SQLQuery = `
        SELECT
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,

            p.id_publisher,
            p.code_publisher,
            p.name_publisher,

            GROUP_CONCAT(DISTINCT a.name_author) AS authors,
            GROUP_CONCAT(DISTINCT g.name_genre) AS genres

        FROM book b

        LEFT JOIN publisher p
            ON b.id_publisher = p.id_publisher

        LEFT JOIN book_author ba
            ON b.id_book = ba.id_book

        LEFT JOIN author a
            ON ba.id_author = a.id_author

        LEFT JOIN book_genre bg
            ON b.id_book = bg.id_book

        LEFT JOIN genre g
            ON bg.genre_id = g.genre_id

        WHERE b.id_publisher = ?

        GROUP BY
            b.id_book,
            b.code_book,
            b.title,
            b.description,
            b.published_year,
            b.isbn,
            b.stock,
            b.cover_image,
            b.pages,
            b.created_at,
            p.id_publisher,
            p.code_publisher,
            p.name_publisher
    `;

    return dbPool.execute(SQLQuery, [publisherId]);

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


    getBookByPublisher

    
}