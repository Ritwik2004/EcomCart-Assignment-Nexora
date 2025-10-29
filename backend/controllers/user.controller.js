import { User } from "../models/User.model.js"
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/tokenGenerator.js";

const signup = async (req, res) => {
    console.log("comming signup 1")
    const {email, password} = req.body
    try {
        if (!email || !password) {
            throw new ApiError(400, "'email', 'password' are must be required.")
        }
        const userFind = await User.findOne({ email })
        if (userFind) {
            return res.json({ success: false, message: "Account with this email previously exist..." })
        }
        const salt = await bcrypt.genSalt(10)
        const hasedPassword = await bcrypt.hash(password, salt)
        const createUser = await User.create({
            email,
            password: hasedPassword
        })
        if (!createUser) {
            throw new ApiError(401, "Something went wrong when create new user...")
        }
        const user = await User.findById(createUser._id).select(
            "-password"
        )
        const token = generateToken(user._id)
        res.json({ success: true, userData: user, token, message: "Account created successfully..." })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

const login = async (req, res) => {
    console.log("comming login 1")
    try {
        const { email, password } = req.body
        const userData = await User.findOne({ email })
        if (!userData) {
            return res.json({ success: false, message: "User with this email is not found. Please sign Up first !!!" })
        }
        const isPasswordCorrest = await bcrypt.compare(password, userData.password);
        if (!isPasswordCorrest) {
            return res.json({ success: false, message: "Invalid credintial" })
        }
        const token = await generateToken(userData._id)
        res.json({ success: true, userData, token, message: "Login successfully." })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export {
    signup,
    login
}