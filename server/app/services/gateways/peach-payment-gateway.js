import {BasePaymentGateway} from "./base-payment-gateway.js";


class PeachPaymentGateway extends BasePaymentGateway {
    constructor() {
        super()
    }

    async chargeCard() {
        return {
            status: 'pending',
            provider: 'peach'
        }
    }

     async verifyTransaction() {
        return {
            status: 'success',
            provider: 'peach'
        }
     }
}

export {PeachPaymentGateway}