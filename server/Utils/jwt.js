import jwt from "jsonwebtoken"

const GenerateToken = async(id) => {
 return jwt.sign({ id }, process.env.JWT_SECRET_KEY);
}

export const createSendToken = async(user,code,res) => {
   
   console.log(user);
   let id = user._id;
   const Token = await GenerateToken(id)
   user.password = undefined;
   return res.status(code).json({
    status: "success",
    Token,
    data: user,
  });
}

// Verify JWT Token
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET_KEY);
};
