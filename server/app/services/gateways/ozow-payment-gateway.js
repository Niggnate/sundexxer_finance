import {BasePaymentGateway} from "./base-payment-gateway.js";


class OzowPaymentGateway extends BasePaymentGateway {

    constructor() {
        super()
    }


    async chargeCard() {
        return {
            status: 'pending',
            provider: 'ozow'
        }
    }

    async verifyTransaction() {
        return {
            status: 'success',
            provider: 'ozow'
        }
    }
}

export { OzowPaymentGateway }