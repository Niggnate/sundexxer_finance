import {BaseRoute} from "./base-route.js";
import express from "express";
import {HealthController} from "../controllers/health-controller.js";


class HealthRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { getHealthStatus } = HealthController

        router.get("/", getHealthStatus)
    }
}

export { HealthRoute }