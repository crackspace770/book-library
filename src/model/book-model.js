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



///////////////////////////////////////////////////////////////////////////////


// //publisher
// const getPublisher = () => {

//     const SQLQuery = 'SELECT * FROM publisher';

//     return dbPool.execute(SQLQuery);
// }

// const addPublisher = (body) =>{

//     const SQLQuery = `
//         INSERT INTO publisher
//         (name_publisher, address, website)
//         VALUES (?, ?, ?)
//     `;

//     return dbPool.execute(SQLQuery, [body.name, body.address, body.website]);

// }

// const updatePublisherCode = (id, code) => {

//     const SQLQuery = `
//         UPDATE publisher
//         SET code_publisher = ?
//         WHERE id_publisher = ?
//     `;

//     return dbPool.execute(SQLQuery, [code, id]);

// }


// const getPublisherByName = (name) => {

//     const SQLQuery = `
//         SELECT *
//         FROM publisher
//         WHERE LOWER(name_publisher) = LOWER(?)
//     `;

//     return dbPool.execute(SQLQuery, [name]);

// }


// //genres

// const getGenres = () =>{

//     const SQLQuery = 'SELECT * FROM genre';

//     return dbPool.execute(SQLQuery);

// }

// const getGenreByName = (name) => {

//     const SQLQuery = `
//         SELECT *
//         FROM genre
//         WHERE LOWER(name_genre) = LOWER(?)
//     `;

//     return dbPool.execute(SQLQuery, [name]);

// }

// const addGenre = (name) => {

//     const SQLQuery = `
//         INSERT INTO genre
//         (name_genre)
//         VALUES (?)
//     `;

//     return dbPool.execute(SQLQuery, [name]);

// }

// const updateGenreCode = (id, code) => {

//     const SQLQuery = `
//         UPDATE genre
//         SET code_genre = ?
//         WHERE genre_id = ?
//     `;

//     return dbPool.execute(SQLQuery, [code, id]);

// }

// //authors

// const getBookAuthor = () =>{

//     const SQLQuery = 'SELECT * FROM author';

//     return dbPool.execute(SQLQuery);
// }   



// const addAuthor = (body) => {

//     const SQLQuery = `
//         INSERT INTO author
//         (name_author, bio)
//         VALUES (?, ?)
//     `;

//     return dbPool.execute(SQLQuery, [
//         body.name,
//         body.bio
//     ]);

// }

// const updateAuthorCode = (id, code) => {

//     const SQLQuery = `
//         UPDATE author
//         SET code_author = ?
//         WHERE id_author = ?
//     `;

//     return dbPool.execute(SQLQuery, [
//         code,
//         id
//     ]);

//}

module.exports = {
    getAllBook,

    addBook,
    updateBookCode,
    addBookAuthor,
    addBookGenre,
    getBookByISBN,

    // addPublisher,
    // getPublisher,
    // getPublisherByName,
    // updatePublisherCode,
    // getGenres,
    // getGenreByName,
    // addGenre,
    // updateGenreCode,
    // getBookAuthor,
    // addAuthor,
    // updateAuthorCode
}