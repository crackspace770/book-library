const dbPool = require("../config/database.js");


//publisher
const getPublisher = () => {

    const SQLQuery = `
    SELECT 
        id_publisher,
        code_publisher,
        name_publisher
    FROM publisher
    ORDER BY id_publisher ASC;
    `;
    

    return dbPool.execute(SQLQuery);
}

const addPublisher = (body) =>{

    const SQLQuery = `
        INSERT INTO publisher
        (name_publisher, address, website)
        VALUES (?, ?, ?)
    `;

    return dbPool.execute(SQLQuery, [body.name, body.address, body.website]);

}

const updatePublisherCode = (id, code) => {

    const SQLQuery = `
        UPDATE publisher
        SET code_publisher = ?
        WHERE id_publisher = ?
    `;

    return dbPool.execute(SQLQuery, [code, id]);

}


const getPublisherByName = (name) => {

    const SQLQuery = `
        SELECT *
        FROM publisher
        WHERE LOWER(name_publisher) = LOWER(?)
    `;

    return dbPool.execute(SQLQuery, [name]);

}


//genres

const getGenres = () =>{

    const SQLQuery = `
    SELECT 
         genre_id,
        code_genre,
        name_genre
    FROM genre
    ORDER BY genre_id ASC
    `;

    return dbPool.execute(SQLQuery);

}

const getGenreByName = (name) => {

    const SQLQuery = `
        SELECT *
        FROM genre
        WHERE LOWER(name_genre) = LOWER(?)
    `;

    return dbPool.execute(SQLQuery, [name]);

}

const addGenre = (name) => {

    const SQLQuery = `
        INSERT INTO genre
        (name_genre)
        VALUES (?)
    `;

    return dbPool.execute(SQLQuery, [name]);

}

const updateGenreCode = (id, code) => {

    const SQLQuery = `
        UPDATE genre
        SET code_genre = ?
        WHERE genre_id = ?
    `;

    return dbPool.execute(SQLQuery, [code, id]);

}

//authors

const getBookAuthor = () =>{

    const SQLQuery = `
        SELECT 
            id_author,
            code_author,
            name_author
        FROM author
        ORDER BY id_author ASC
    `;

    return dbPool.execute(SQLQuery);
}   



const addAuthor = (body) => {

    const SQLQuery = `
        INSERT INTO author
        (name_author, bio)
        VALUES (?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.bio
    ]);

}

const updateAuthorCode = (id, code) => {

    const SQLQuery = `
        UPDATE author
        SET code_author = ?
        WHERE id_author = ?
    `;

    return dbPool.execute(SQLQuery, [
        code,
        id
    ]);

}

module.exports = {
    getPublisher,
    addPublisher,
    updatePublisherCode,
    getPublisherByName,
    getGenres,
    getGenreByName,
    addGenre,
    updateGenreCode,
    getBookAuthor,
    addAuthor,
    updateAuthorCode
}