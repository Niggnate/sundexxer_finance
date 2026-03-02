import {PaymentService} from "../services/payment-service.js";
import {CardTokenModel} from "../models/card-token-model.js";


class PaymentController {


    static async doChargeCard(request, response) {
        const { provider, token, amount, email, reference } = request.body
        const results = await PaymentService.chargeCard({
            provider,
            token,
            amount,
            customerEmail: email,
            reference
        })
        response.json({results})
    }

    static async verifyCharge(request, response) {
        const { provider, id, reference } = request.body
        const results = await PaymentService.verifyPayment({
            provider,
            id,
            reference
        })
        response.json({results})
    }

    static async saveCardToken(request, response) {
        const { provider, token, brand, last4, expMonth, expYear } = request.body
        const card = await CardTokenModel.create({
            user: request.user.id,
            provider,
            token,
            brand,
            last4,
            expMonth,
            expYear
        })
        response.status(201).json({ card })
    }
}

export {PaymentController}