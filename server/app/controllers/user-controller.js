import {UserModel} from "../models/user-model.js";


class UserController {


    static async me(request, response) {
        const user = await UserModel.findById(request.user.id).select('-password')
        response.json({ user })
    }

    static async listUsers(request, response) {
        const users = await UserModel.find().select('-password').limit(200)
        response.json({ users })
    }

    static async setRole(request, response) {
        const user = await UserModel.findByIdAndUpdate(request.params.id, {
            role: request.body.role
        }, {
            new: true
        })
        response.json({ user })
    }
}

export { UserController }