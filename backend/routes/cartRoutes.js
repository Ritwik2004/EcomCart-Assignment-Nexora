import {Router} from "express";
import { getCart, addToCart, removeFromCart, checkout } from "../controllers/cart.controller.js";
import { verifyJWT } from "../middlewire/auth.middlewire.js";

const router = Router();
router.route("/getCart").get(verifyJWT, getCart)
router.route("/addCart").post(verifyJWT, addToCart)
router.route("/removeCart/:id").delete( verifyJWT, removeFromCart)
router.route("/checkout").get( verifyJWT, checkout)


export default router;
