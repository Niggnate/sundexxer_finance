import {BaseRoute} from "./base-route.js";
import {AuthenticationController} from "../controllers/authentication-controller.js";
import express from "express";


class AuthenticationRoute extends BaseRoute {
    constructor() {
        super();
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { register, login } = AuthenticationController

        router.post("/login", login)
        router.post("/register", register)
    }
}

export { AuthenticationRoute }