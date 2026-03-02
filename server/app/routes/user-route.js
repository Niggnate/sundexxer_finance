import express from "express";
import {BaseRoute} from "./base-route.js";
import {Authentication} from "../middlewares/authentication.js";
import {UserController} from "../controllers/user-controller.js";


class UserRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { authenticate, permit } = Authentication
        const { me, listUsers, setRole } = UserController

        router.get("/me", authenticate(true), me)
        router.get("/", authenticate(true), permit("admin", "agent", "compliance", "collections"), listUsers)
        router.patch("/:id/role", authenticate(true), permit("admin"), setRole)
    }
}

export { UserRoute }