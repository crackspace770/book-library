const dbPool = require("../config/database.js");

const getAllBook = () => {

    const SQLQuery = 'SELECT * FROM books';

    return dbPool.execute(SQLQuery);

}

const getGenres = () =>{

    const SQLQuery = 'SELECT * FROM GENRES';

    return dbPool.execute(SQLQuery);

}

const getBookAuthor = () =>{

    const SQLQuery = 'SELECT * FROM AUTHORS';

    return dbPool.execute(SQLQuery);
}   


module.exports = {
    getAllBook,
    getGenres,
    getBookAuthor
}