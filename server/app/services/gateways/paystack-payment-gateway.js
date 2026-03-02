import {BasePaymentGateway} from "./base-payment-gateway.js";
import {configuration} from "../../configurations/configuration.js";
import axios from "axios";


class PaystackPaymentGateway extends BasePaymentGateway {
    constructor() {
        super()
        if (!configuration.gateway.paystack.secret) throw new Error('Missing [PAYSTACK] configuration gateway secret')
        this.http = axios.create({
            baseUrl: 'https://api.paystack.co',
            headers: {
                Authorization: `Bearer ${configuration.gateway.paystack.secret}`
            }
        })
    }

    async tokenizeCard() {
        throw new Error('Use paystack inline/hosted fields for tokens')
    }

    async chargeCard({ amount, email, reference }) {
        const { data } = await this.http.post('/transaction/initialize', {
            amount: Math.round(amount * 100),
            email,
            reference
        })
        return {
            authorizationUrl: data.data.authorization_url,
            reference: data.data.reference,
        }
    }

    async verifyTransaction({ reference }) {
        const { data } = await this.http.get(`/transaction/verify/${reference}`)
        return {
            success: data.data.status,
            amount: data.data.amount / 100
        }
    }
}

export {PaystackPaymentGateway}