import {BaseRoute} from "./base-route.js";
import express from "express";
import {Authentication} from "../middlewares/authentication.js";
import {PaymentController} from "../controllers/payment-controller.js";


class PaymentRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { authenticate } = Authentication
        const { doChargeCard, verifyCharge, saveCardToken } = PaymentController

        router.post('/charge-card', authenticate(true), doChargeCard)
        router.post('/verify-card', authenticate(true), verifyCharge)
        router.post('/card-token', authenticate(true), saveCardToken)
    }
}

export { PaymentRoute }