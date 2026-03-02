import {BaseRoute} from "./base-route.js";
import express from "express";


class WebhooksRoute extends BaseRoute {
    constructor() {
        super()
        this.router = express.Router()
        this.setRouter(this.router)
        this.useRoute()
    }

    useRoute() {
        const router = this.getRouter()
        router.post('/stripe', (req, res) => res.status(200).json({ok: true}))
        router.post('/paystack', (req, res) => res.status(200).json({ok: true}))
        router.post('/peach', (req, res) => res.status(200).json({ok: true}))
        router.post('/ozow', (req, res) => res.status(200).json({ok: true}))
    }
}

export { WebhooksRoute }