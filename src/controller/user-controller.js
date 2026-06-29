const UserModel = require("../model/user-model.js");
const bcrypt = require('bcrypt');

const getAllUser = async (req, res) => {

    try{
    const [data] = await UserModel.getAllUsers();

    res.status(200).json({ 
        message: "Get all users",
        data: data
    });

    if(data.length === 0) {
        res.status(404).json({
            message: "No users found"
        })
    }

    }catch(err){
        res.status(500).json({
            message: "Error while getting all users",
            error: err.message
        })

    }
 
    

}

const loginUser = async (req, res) =>{

  const { email, password } = req.body;

  try {

    await UserModel.loginUser(email, password);

    res.status(200).json({
      message: "Login user successfully",
      data: {
        email,
        password
      }
    });

    if(!email || !password) {
      res.status(400).json({
        message: "Email and password are required",

      });
    }
    

  }catch(err){
    res.status(500).json({
      message: "Error while logging in user",
      error: err.message
    })
  }

}

const createUser = async (req, res) => {

  const  { name, email, password } = req.body;

  try {
    
    //cek validasi inputan
    if(!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
      });
    }


    const hashedPassword = await bcrypt.hash(password, 10);

     await UserModel.createNewUser({ name, email, password: hashedPassword });

    res.status(201).json({
      success: true,
      message: "Create a new user",
      data: { name, email, password: hashedPassword }
    });


  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Error while creating a new user",
      error: err.message
    });

  }
};

const updateUser = async (req, res) => {

    const { id, name, email, address } = req.body;

     if(!id) {
        res.status(400).json({
          success: false,
          message: "User ID is required"
        });
      }

    try {

        await UserModel.updateUser({ name, email, address }, id);
        res.status(200).json({
        success: true,  
        message: "Update user successfully",
        data: {
            id,
            name,
            email,
            address
          }
      });

     

    } catch(err){
      res.status(500).json({
        success: false,
        message: "Error while updating user",
        error: err.message
      })

    }

  
};

const deleteUser = async (req, res) => {
  const {id} = req.body;

   if(!id) {
      res.status(400).json({
        message: "User ID is required"
      });
    }


  try{

    await UserModel.deleteUser(id);

    res.json({
      message: "Delete user successfully",
      data: {
        id
      }
    });

   
  }catch(err){
    res.status(500).json({
      message: "Error while deleting user",
      error: err.message
    });

  }
}

module.exports = {
  getAllUser,
  loginUser,
  createUser,
  updateUser,
  deleteUser
};