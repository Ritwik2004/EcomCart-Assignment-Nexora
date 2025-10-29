import mongoose, { Schema } from "mongoose";

const products = new Schema(
    {
        Name : {
            type : String,
            required : true,
        },
        price : {
            type : Number,
            required : true
        },
        Image : {
            type : String,
            required : true
        }
    },
    {
        timestamps : true
    }
)

export const Products = mongoose.model("Products",products)