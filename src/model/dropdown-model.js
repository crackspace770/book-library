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

const getPublisherPagination = (limit, offset, keyword = "") => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT
            id_publisher,
            code_publisher,
            name_publisher,
            address,
            website
        FROM publisher
        WHERE
            ? = ''
            OR code_publisher LIKE ?
            OR name_publisher LIKE ?
        ORDER BY id_publisher DESC
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

const countPublisherPagination = (keyword = "") => {

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM publisher
        WHERE
            ? = ''
            OR code_publisher LIKE ?
            OR name_publisher LIKE ?
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

const searchPublisherDropdown = (keyword = "") => {

    const SQLQuery = `
        SELECT
            id_publisher,
            code_publisher,
            name_publisher
        FROM publisher
        WHERE
            name_publisher LIKE ?
            OR code_publisher LIKE ?
        ORDER BY name_publisher ASC
        LIMIT 20
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        search,
        search
    ]);
};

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

const updatePublisher = (body, idPublisher) => {

    const SQLQuery = `
        UPDATE publisher
        SET
            name_publisher = ?,
            address = ?,
            website = ?
        WHERE id_publisher = ?
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.address,
        body.website,
        idPublisher
    ]);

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

const getGenrePagination = (limit, offset, keyword = "") => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT
            genre_id,
            code_genre,
            name_genre
        FROM genre
        WHERE
            ? = ''
            OR code_genre LIKE ?
            OR name_genre LIKE ?
        ORDER BY genre_id DESC
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

const countGenrePagination = (keyword = "") => {

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM genre
        WHERE
            ? = ''
            OR code_genre LIKE ?
            OR name_genre LIKE ?
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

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

const updateGenre = (name, genreId) => {

    const SQLQuery = `
        UPDATE genre
        SET name_genre = ?
        WHERE genre_id = ?
    `;

    return dbPool.execute(SQLQuery, [
        name,
        genreId
    ]);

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

const getAuthorPagination = (limit, offset, keyword = "") => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT
            id_author,
            code_author,
            name_author,
            bio
        FROM author
        WHERE
            ? = ''
            OR code_author LIKE ?
            OR name_author LIKE ?
        ORDER BY id_author DESC
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

const countAuthorPagination = (keyword = "") => {

    keyword = keyword.trim();

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM author
        WHERE
            ? = ''
            OR code_author LIKE ?
            OR name_author LIKE ?
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        keyword,
        search,
        search
    ]);
};

const searchAuthorDropdown = (keyword = "") => {

    const SQLQuery = `
        SELECT
            id_author,
            code_author,
            name_author
        FROM author
        WHERE
            name_author LIKE ?
            OR code_author LIKE ?
        ORDER BY name_author ASC
        LIMIT 20
    `;

    const search = `%${keyword}%`;

    return dbPool.execute(SQLQuery, [
        search,
        search
    ]);
};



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


const updateAuthor = (body, authorId) => {

    const SQLQuery = `
        UPDATE author
        SET
            name_author = ?,
            bio = ?
        WHERE id_author = ?
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.bio,
        authorId
    ]);

}

module.exports = {
    getPublisher,
    addPublisher,
    updatePublisherCode,
    getPublisherByName,
    updatePublisher,
    getPublisherPagination,
    countPublisherPagination,
    searchPublisherDropdown,

    getGenres,
    getGenreByName,
    addGenre,
    updateGenreCode,
    updateGenre,
    getGenrePagination,
    countGenrePagination,

    getBookAuthor,
    addAuthor,
    updateAuthorCode,
    updateAuthor,
    getAuthorPagination,
    countAuthorPagination,
    searchAuthorDropdown,
}