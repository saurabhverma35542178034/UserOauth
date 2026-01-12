// user.service.js
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const AppError = require("../Error/app.error");
const bcrypt = require("bcrypt");
const secret=process.env.J

exports.signup = async (req, res, next) => {
  // 'next' zaroori hai
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return next(new AppError("User details are missing", 400));
    }

    // Check if user exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return next(new AppError("User already exists", 400));
    }

    // Password Hashing
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    // Create Instance and Save
    const newUser = new userModel({
      name,
      email,
      password: hashPassword,
      role: "guest",
    });

    const savedUser = await newUser.save();

    // Response
    res.status(201).json({
      success: true,
      data: savedUser,
    });
  } catch (error) {
    // Ye line errorMiddleware ko bhejti hai
    next(error);
  }
};

// we should not use try and catch we should use wrapper function
exports.login = async (req,res,next) => {
  try {
    console.log("login service par hu");
    
    const { email, password } = req.body;
    console.log(email,password);
    
    if (!email || !password)
      throw new AppError("Email/Password missing !", 400);
    const user = await userModel.findOne({ email });
    if (!user)
      throw new AppError("User not exist credentials", 400);
        
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new AppError("Invaild credentials", 400);
      }
     const token = jwt.sign({ userId: user._id }, secret, {
       expiresIn: "1h",
     });
    res.status(200).json({ token }); 

  } catch (error) {

    console.log(error);
    
  }
 }

 // we can use wrapper function here
exports.profile = async (req, res, next) => { 
  try {
    const userId = req.params.id;
    const user = userModel.findOne({ userId });
    if (!user) {
      return next(new AppError("User with this ID not found", 404));
    }
    res.status(200).json({
      success: true,
      message: "User profile fetched by Admin",
      data: user,
    });
  } catch (error) {
    next
  }
} 
// we can use a wrapper fucntion for try and catch
exports.alluser = async (req, res, next) => { 
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page-1)* limit;
  const users = await userModel.find({}).skip(skip).limit(limit);
  res.status(200).json({
    users,
  });
}