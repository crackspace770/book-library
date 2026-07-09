const UserModel = require("../model/user-model.js");
const bcrypt = require('bcrypt');

const getAllUser = async (req, res) => {

    try{
    const [data] = await UserModel.getAllUsers();

        
    if(data.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No users found"
        })
    }

    return res.status(200).json({ 
        success: true,
        message: "Get all users",
        data: data
    });


    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while getting all users",
            error: err.message
        })

    }
 
  
}

const getUserById = async (req, res) =>{

    const {idUser} = req.body;

    if(!idUser) {
      return res.status(400).json({
        success:false,
        message: "ID user required"
      })
    }
    
    try{

      const [data] = await UserModel.getUserById(idUser);

      if(data.length === 0) {

        return response.status(404).json({
          success: false,
          message:"User not found"
        })
      }

      const user = data[0];

      res.status(200).json({
        success:true,
        message: "Get user detail",
        data:user
      })

    }catch(err) {
      return res.status(500).json({
        success : false,
        message: "Error getting user detail",
        error: err.message
      })

    }
    

}


const loginUser = async (req, res) =>{

  const { email, password } = req.body;


  if(!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",

      });
    }

  try {

    const [rows] = await UserModel.loginUser(email, password);


    if(rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const user = rows[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login user successfully",
      data: { 
        id: user.id_user,
        name: user.name,
        email: user.email,
        address: user.address
      }
    });

    
    

  }catch(err){
    return res.status(500).json({
      success: false,
      message: "Error while logging in user",
      error: err.message
    })
  }

}

const createUser = async (req, res) => {

  const  { name, email, password, address, idUserLevel, idUserGroup } = req.body;


 //cek validasi inputan
    if(!name || !email || !password || !address || !idUserLevel || !idUserGroup) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

  try {
     
  
    const hashedPassword = await bcrypt.hash(password, 10);

     await UserModel.createNewUser({ 
      name, 
      email, 
      password: hashedPassword, 
      address,
      idUserLevel,
      idUserGroup
    });

    return res.status(201).json({
      success: true,
      message: "Create a new user",
      data: { 
        name, 
        email,
        password: hashedPassword,  
        address,
        idUserLevel,
        idUserGroup
      }
    });


  } catch (err) {

    return res.status(500).json({
      success: false,
      message: "Error while creating a new user",
      error: err.message
    });

  }
};

const registerUser = async (req, res) => {

  const  { name, email, password, address } = req.body;


 //cek validasi inputan
    if(!name || !email || !password || !address) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password, and address are required"
      });
    }

  try {
    
  
    const hashedPassword = await bcrypt.hash(password, 10);

     await UserModel.registerNewUser({ name, email, password: hashedPassword, address });

    return res.status(201).json({
      success: true,
      message: "Create a new user",
      data: { 
        name, 
        email, 
        address
      }
    });


  } catch (err) {

    return res.status(500).json({
      success: false,
      message: "Error while creating a new user",
      error: err.message
    });

  }
};


const getUserLevel = async (req, res) => {

    try{
    const [data] = await UserModel.getUserLevel();

        
    if(data.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No user levels found"
        })
    }

    return res.status(200).json({ 
        success: true,
        message: "Get all user levels",
        data: data
    });


    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while getting all user levels",
            error: err.message
        })

    }
 
  
}

const getUserGroup = async (req, res) => {

    try{
    const [data] = await UserModel.getUserGroup();

        
    if(data.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No user groups found"
        })
    }

    return res.status(200).json({ 
        success: true,
        message: "Get all user groups",
        data: data
    });


    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while getting all user groups",
            error: err.message
        })

    }
 
  
}



const updateUser = async (req, res) => {

    const { id, name, email, address, idUserLevel, idUserGroup } = req.body;

     if(!id) {
        return res.status(400).json({
          success: false,
          message: "User ID is required"
        });
      }

    try {

        await UserModel.updateUser({ name, email, address, idUserLevel, idUserGroup }, id);
        return res.status(200).json({
          success: true,
          message: "Update user successfully",
          data: {
            id,
            name,
            email,
            address,
            idUserLevel,
            idUserGroup
          }
      });

     

    } catch(err){
      return res.status(500).json({
        success: false,
        message: "Error while updating user",
        error: err.message
      })

    }

  
};

const deleteUser = async (req, res) => {
  const {id} = req.body;

   if(!id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required"
      });
    }


  try{

    await UserModel.deleteUser(id);

    return res.status(200).json({
      success: true,
      message: "Delete user successfully",
      data: {
        id
      }
    });

   
  }catch(err){
    return res.status(500).json({
      success: false,
      message: "Error while deleting user",
      error: err.message
    });

  }
}

module.exports = {
  getAllUser,
  getUserById,
  loginUser,
  createUser,
  registerUser,
  getUserLevel,
  getUserGroup,
  updateUser,
  deleteUser
};