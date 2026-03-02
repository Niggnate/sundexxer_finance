import {BaseRoute} from "./base-route.js";
import express from "express";
import {AdminController} from "../controllers/admin-controller.js";
import {Authentication} from "../middlewares/authentication.js";


class AdminRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { authenticate, permit } = Authentication
        const { dashboard, listUsers, listAllLoans, listPayments } = AdminController

        router.get('/dashboard', authenticate(true), permit('admin'), dashboard)
        router.get('/users', authenticate(true), permit('admin'), listUsers)
        router.get('/loans', authenticate(true), permit('admin', 'agent', 'collections', 'compliance'), listAllLoans)
        router.get('/payments', authenticate(true), permit('admin', 'collections'), listPayments)
    }
}

export { AdminRoute }