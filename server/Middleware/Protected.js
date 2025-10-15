
import {verifyToken}  from "../Utils/jwt.js";
import User from "../Model/UserModel.js";

 const Protected = async(req, res, next)=>{
   try {
  // 2nd way by assign to variable // Extract Token from Bearer Headers
  const authHeader = req.headers.Authorization || req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: 'fail',
        message: 'Access denied. No token provided.'
      });
    }

  // Pass it to verifyToken Handler if correctly verify return user id of particular user which we used for login
  const result = await verifyToken(token);

  // we check for user exist or not | if exist we return it to the req.user model
  const ExistUser = await User.findById(result.id);
  
  // if exist we return it to the req.user model
  req.user = ExistUser;
  
  // call the next() middleware in the path, IN this is book api
    next();
   } catch (error) {
     return res.status(400).json({
      status:"Fail",
      message:error.message,
     })
   }
}

export default Protected;