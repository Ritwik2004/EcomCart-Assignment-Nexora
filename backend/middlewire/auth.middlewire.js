import { ApiError } from "../utils/ApiError.js";
import { AsyncHandeler } from "../utils/asyncHandeler.js";
import { User } from "../models/User.model.js";
import jwt from "jsonwebtoken";

export const verifyJWT = AsyncHandeler(async(req,res,next) => {
    console.log("comming to middlewire")
    try {
        console.log("try block")
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
        console.log("token : ",token)
        if(!token){
            throw new ApiError(401,"Unauthorised request...");
        }
        const decodedToken = jwt.verify(token,process.env.JWT_SECRET);
        console.log("decoded Token : ",decodedToken)
        const user = await User.findById(decodedToken.userId).select("-password");
        console.log("User : ",user)
        if(!user){
            throw new ApiError(401,"Invalid AccessToken...")
        }
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(400,error.message || "Invalid AccessToken...");
    }
})