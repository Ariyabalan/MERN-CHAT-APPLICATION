import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.headers.token;

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.userId).select("-password");

    if(!user){
      return res.json({success: false, message: "user not found!"})
    }

    req.user = user;
    
    next();

  } catch (error) {
    console.log("ERROR IN THE MIDDLEWARE", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

