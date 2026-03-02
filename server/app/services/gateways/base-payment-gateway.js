


class BasePaymentGateway {


    async tokenizeCard(payload) {
        throw new Error("Not implemented")
    }

    async chargeCard(payload) {
        throw new Error("Not implemented")
    }

    async verifyTransaction(payload) {
        throw new Error("Not implemented")
    }
}

export {BasePaymentGateway}