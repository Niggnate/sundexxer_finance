import {BaseRoute} from "./base-route.js";
import express from "express";
import {LoanController} from "../controllers/loan-controller.js";
import {Authentication} from "../middlewares/authentication.js";


class LoanRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        const { createLoan, listLoans, getLoan, updateLoan } = LoanController
        const { authenticate, permit } = Authentication

        router.post('/', authenticate(true), createLoan)
        router.get('/', authenticate(true), listLoans)
        router.get('/:id', authenticate(true), getLoan)
        router.patch('/:id', authenticate(true), permit('admin', 'agent'), updateLoan)
    }
}

export { LoanRoute }