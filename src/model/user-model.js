const dbPool = require("../config/database.js");

const getAllUsers = () =>{

    const SQLQuery = 'SELECT * FROM users';

    return dbPool.execute(SQLQuery);

}

const loginUser = (email, password) => {
  const SQLQuery = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
  return dbPool.execute(SQLQuery);
}

const createNewUser = (body) =>{
  const SQLQuery = `INSERT INTO users (name, email, password, address) 
                    VALUES('${body.name}', 
                    '${body.email}', 
                    '${body.password}', 
                    '${body.address}')`; 

  return dbPool.execute(SQLQuery); 
}

const updateUser = (body, idUser) => {
    const SQLQuery = `
        UPDATE users
        SET name = ?,
            email = ?,
            address = ?
        WHERE id_user = ?
    `;

    return dbPool.execute(SQLQuery, [
        body.name,
        body.email,
        body.address,
        idUser
    ]);
};
const deleteUser = (idUser) => {
  const SQLQuery = `DELETE FROM users WHERE id_user = ?`;
  return dbPool.execute(SQLQuery, [idUser]);
}

module.exports = {
  loginUser,
  getAllUsers,
  createNewUser,
  updateUser,
  deleteUser
}