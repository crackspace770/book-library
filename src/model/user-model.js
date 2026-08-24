const dbPool = require("../config/database.js");

const getAllUsers = (limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    const SQLQuery = `
        SELECT *
        FROM users
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.query(SQLQuery);

};



const countSearchUsers = (keyword) => {

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM users
        WHERE
            name LIKE ?
            OR email LIKE ?
    `;

    return dbPool.execute(SQLQuery, [
        search,
        search
    ]);

}

const countSearchUsersMembers = (keyword) => {

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM users
        WHERE
            id_user_level = 4
            AND(
            name LIKE ?
            OR email LIKE ?
            )
            
    `;

    return dbPool.execute(SQLQuery, [
        search,
        search
    ]);

}

const countUsers = () => {

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM users
    `;

    return dbPool.execute(SQLQuery);

};


const getUsersMember = (limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    const SQLQuery = `
        SELECT *
        FROM users
        where id_user_level = 4
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.query(SQLQuery);

};

const countUsersMember = () => {

    const SQLQuery = `
        SELECT COUNT(*) AS total
        FROM users
        WHERE id_user_level = 4
    `;

    return dbPool.execute(SQLQuery);
};

const getUserById = (idUser) => {
  const SQLQuery = 'SELECT * FROM users WHERE id_user = ?';
  return dbPool.execute(SQLQuery, [idUser]);
};

const loginUser = (email) => {
  const SQLQuery = `
    SELECT * FROM users
    WHERE email = ?
  `;

  return dbPool.execute(SQLQuery, [email]);
};

const createNewUser = (body) => {

    const SQLQuery = `
        INSERT INTO users
        (name, email, password, address, id_user_level, id_user_group)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.email,
        body.password,
        body.address,
        body.idUserLevel,
        body.idUserGroup
    ]);
}
 
const registerNewUser = (body) => {

    const SQLQuery = `
        INSERT INTO users
        (name, email, password, address, id_user_level, id_user_group)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.email, 
        body.password,
        body.address,
        4,
        1
    ]);
}


const getUserLevel = () =>{

const SQLQuery = 'SELECT * FROM user_level';

    return dbPool.execute(SQLQuery);

}

const getUserGroup = () =>{
    
const SQLQuery = 'SELECT * FROM user_group';

    return dbPool.execute(SQLQuery);

}


const updateUser = (body, idUser) => {
    const SQLQuery = `
        UPDATE users
        SET name = ?,
            email = ?,
            address = ?,
            id_user_level = ?,
            id_user_group = ?
        WHERE id_user = ?
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.email,
        body.address,
        body.idUserLevel,
        body.idUserGroup,
        idUser
    ]);
};


const deleteUser = (idUser) => {
  const SQLQuery = `DELETE FROM users WHERE id_user = ?`;
  return dbPool.execute(SQLQuery, [idUser]);
}

const searchUsers = (keyword, limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT *
        FROM users
        WHERE
            name LIKE ?
            OR email LIKE ?
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.query(SQLQuery, [
        search,
        search
    ]);

}

const searchUsersMembers = (keyword, limit, offset) => {

    limit = Math.min(Math.max(1, Number(limit)), 100);
    offset = Math.max(0, Number(offset));

    const search = `%${keyword}%`;

    const SQLQuery = `
        SELECT *
        FROM users
        WHERE
            id_user_level = 4
            AND(
            name LIKE ?
            OR email LIKE ?
            )
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return dbPool.query(SQLQuery, [
        search,
        search
    ]);

}






module.exports = {
  loginUser,
  countUsers,
  searchUsers,
  countSearchUsers,
  countSearchUsersMembers,

  searchUsersMembers,

  getUsersMember,
  countUsersMember,

  getUserById,
  getAllUsers,
  getUserLevel,
  getUserGroup,
  createNewUser,
  registerNewUser,
  updateUser,
  deleteUser
}