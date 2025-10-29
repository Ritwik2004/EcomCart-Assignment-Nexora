import {Router} from "express";
import { login, signup } from "../controllers/user.controller.js";

const router = Router();
router.route("/signup").post(signup)
router.route("/login").post(login)
// router.get("/signup", signup);
// router.get("/login", login);

export default router;
