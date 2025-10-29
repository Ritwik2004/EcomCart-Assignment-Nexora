import mongoose, { Schema } from "mongoose";

const CartProduct = new Schema(
    {
        products : [
            {
                type : Schema.Types.ObjectId,
                ref : "Products"
            }
        ],
        savedBy : {
            type : Schema.Types.ObjectId,
            ref : "User"
        }
    },
    {
        timestamps : true
    }
)

export const Cart = mongoose.model("CartsProduct",CartProduct)