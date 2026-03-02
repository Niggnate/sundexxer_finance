import {BaseRoute} from "./base-route.js";
import express from "express";
import {Authentication} from "../middlewares/authentication.js";
import {AffordabilityController} from "../controllers/affordability-controller.js";


class AffordabilityRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { authenticate } = Authentication
        const { assess } = AffordabilityController

        router.post('/assess', authenticate(true), assess)
    }
}

export { AffordabilityRoute }