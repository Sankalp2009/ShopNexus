import User from "../Model/userModel.js";
import { createSendToken } from "../Utils/jwt.js"
import bcrypt from "bcryptjs"
// Auth Routes
// REGISTER USER
export const Register = async(req, res)=>{
   try {
    const { name, email, role, password, photo } = req.body;
    console.log("📝 Register attempt:", { name, email, role, photo, password: password ? "***" : "missing" });

    // Check if all required fields are provided
    if (!name || !email || !role || !password || !photo) {
      return res.status(400).json({
        status: "Fail",
        message: "Please provide all required fields: name, email, role, password, photo"
      });
    }

    // Check for existing user
    const ExistUser = await User.findOne({ email });
    console.log("🔍 Existing user check:", ExistUser ? "User exists" : "No user found");
    
    if (ExistUser) {
      return res.status(400).json({
        status: "Fail",
        message: "User already exists",
      });
    }

    console.log("✅ Creating new user...");
    const newUser = await User.create({
      name,
      email,
      role,
      photo,
      password: password,
    });

    console.log("✅ User created:", { id: newUser._id, email: newUser.email });
    
    // Call createSendToken
    console.log("🔑 Calling createSendToken...");
    createSendToken(newUser, 201, res);


  } catch (error) {
    console.error("❌ Register error:", error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        status: "Fail",
        message: "Email already exists",
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        status: "Fail",
        message: "Validation failed",
        errors: errors
      });
    }

    return res.status(500).json({
      status: "Fail",
      message: "Internal server error",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}

// LOGIN
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Validate input
    if (!email || !password) {
      return res.status(400).json({
        status: "Fail",
        message: "Please provide email and password.",
      });
    }

    // Step 2: Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        status: "Fail",
        message: "User not found. Please register first.",
      });
    }

    // Step 3: Compare password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        status: "Fail",
        message: "Invalid password.",
      });
    }

    // Step 4: Send token and user data
    createSendToken(user, 200, res);
    
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      status: "Fail",
      message: "Oops something went wrong. Please try again.",
    });
  }
};
