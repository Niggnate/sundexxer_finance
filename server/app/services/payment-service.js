import {StripePaymentGateway} from "./gateways/stripe-payment-gateway.js";
import {PaystackPaymentGateway} from "./gateways/paystack-payment-gateway.js";
import {PeachPaymentGateway} from "./gateways/peach-payment-gateway.js";
import {OzowPaymentGateway} from "./gateways/ozow-payment-gateway.js";


class PaymentService {

    static resolveGateway(provider) {
        switch ((provider || '').toString()) {
            case 'stripe': return new StripePaymentGateway()
            case 'paystack': return new PaystackPaymentGateway()
            case 'peach': return new PeachPaymentGateway()
            case 'ozow': return new OzowPaymentGateway()
            default: throw new Error('Unsupported payment provider')
        }
    }

    static async chargeCard({ provider, ...payload }){
        const gateway = PaymentService.resolveGateway(provider)
        return gateway.chargeCard(payload)
    }

    static async verifyPayment({ provider, ...payload }){
        const gateway = PaymentService.resolveGateway(provider)
        return gateway.verifyTransaction(payload)
    }
}

export {PaymentService}