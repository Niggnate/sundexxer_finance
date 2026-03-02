import {UserModel} from "../models/user-model.js";
import {Logger} from "../configurations/logger.js";
import jwt from "jsonwebtoken";
import {configuration} from "../configurations/configuration.js";


class AuthenticationController {


    static async register(request, response) {
        const { name, email, password } = request.body
        if (!name || !email || !password) return response.status(400).json({ message: "Missing fields" })
        if (await UserModel.findOne({ email })) return response.status(400).json({ message: "Email is already in use" })

        const user = await UserModel.create({
            name,
            email,
            password
        })

        console.log("reached here")
        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, configuration.jwt.secret, {
            expiresIn: configuration.jwt.expiresIn || "7d",
        })

        response.status(201).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }

    static async login(request, response) {
        const { email, password } = request.body
        const user = await UserModel.findOne({ email }).select("+password")
        if (!user || !(await user.comparePassword(password))) return response.status(401).json({ message: "Invalid password" })

        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, configuration.jwt.secret, {
            expiresIn: configuration.jwt.expiresIn || "7d",
        })

        response.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }
}

export { AuthenticationController }