const dbPool = require("../config/database.js");

const getAllUsers = () =>{

    const SQLQuery = 'SELECT * FROM users';

    return dbPool.execute(SQLQuery);

}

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



module.exports = {
  loginUser,
  getUserById,
  getAllUsers,
  getUserLevel,
  getUserGroup,
  createNewUser,
  registerNewUser,
  updateUser,
  deleteUser
}