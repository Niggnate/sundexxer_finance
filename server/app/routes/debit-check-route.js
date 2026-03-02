import {BaseRoute} from "./base-route.js";
import express from "express";
import {DebitCheckController} from "../controllers/debit-check-controller.js";
import {Authentication} from "../middlewares/authentication.js";


class DebitCheckRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { authenticate } = Authentication
        const { createMandate, authenticateMandate, getMandateStatus, submitDebitOrder, getDebitResult } = DebitCheckController

        router.post('/mandate/initiate', authenticate(true), createMandate)
        router.post('/mandate/authenticate', authenticate(true), authenticateMandate)
        router.get('/mandate/:mandateId', authenticate(true), getMandateStatus)
        router.post('/debit/submit', authenticate(true), submitDebitOrder)
        router.get('/debit/result', authenticate(true), getDebitResult)
    }
}

export { DebitCheckRoute }