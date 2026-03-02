import {BasePaymentGateway} from "./base-payment-gateway.js";
import {configuration} from "../../configurations/configuration.js";
import Stripe from "stripe";


class StripePaymentGateway extends BasePaymentGateway {
    constructor() {
        super()
        if (!configuration.gateway.stripe.secret) throw new Error('Missing [STRIPE] configuration gateway secret')
        this.client = new Stripe(configuration.gateway.stripe.secret)
    }

    async tokenizeCard({ number, exp_month, exp_year, cvc }) {
        const token = await this.client.tokens.create({
            card: {
                number,
                exp_month,
                exp_year,
                cvc
            }
        })

        const results = {
            token: token.id,
            brand: token.card.brand,
            last4: token.card.last4,
            exp_month: token.card.exp_month,
            exp_year: token.card.exp_year,
        }

        return new Promise(resolve => {
            resolve(results)
        } )
    }

    async chargeCard({ amount, currency = 'zar', token, customerEmail }) {
        const charge = await this.client.charges.create({
            amount: Math.round(amount * 100),
            currency,
            source: token,
            receipt_email: customerEmail,
            description: "Loan Instalment Charge",
        })
        const results = {
            id: charge.id,
            status: charge.status,
        }

        return new Promise(resolve => {
            resolve(results)
        })
    }

    async verifyTransaction({ id }) {
        const charge = await this.client.charges.retrieve(id)
        const results = {
            id: charge.id,
            status: charge.status,
        }
        return new Promise(resolve => {
            resolve(results)
        })
    }
}

export { StripePaymentGateway }