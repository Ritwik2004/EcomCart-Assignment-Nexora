import mongoose, { Schema } from "mongoose";

const user = new Schema(
    {
        email : {
            type : String,
            required : true,
        },
        password : {
            type : String,
            required : true
        }
    },
    {
        timestamps : true
    }
)


export const User = mongoose.model("User",user)