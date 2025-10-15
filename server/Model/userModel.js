import mongoose from "mongoose";
const { Schema } = mongoose;
import bcrypt from "bcryptjs"

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, "Enter your name"],
  },
  email: {
    type: String,
    unique: true,
    trim:true,
    required: [true, "Enter Your Email"],
  },
   password: {
    type: String,
    trim:true,
    required: [true, "Enter Your Password"],
  },
  role: {
    type: String,
    required: [true, "Enter Your role"],
    enum: {
      values: ["User", "Admin"],
      message: "{VALUE} is not supported",
    },
     default: "user"
  },
  photo: { type: String},

  createdAt: { type: Date, default: new Date() },
});


// Saving password before saving user cred
userSchema.pre('save', async function(next){
// Only hash password if it's modified or new
  if (!this.isModified("password")) return next();
  try {
    this.password = await bcrypt.hash(this.password, 12);
  next();
  } catch (error) {
    next(error);
  }
});

// Below is the solution of OverwriteModelError: Cannot overwrite User model once compiled.
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;