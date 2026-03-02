import {MandateService} from "../services/mandate-service.js";


class DebitCheckController {


    static async createMandate(request, response) {
        const mandate = await MandateService.initiateMandate({
            user: request.user.id,
            loan: request.body.loanId,
            accountNumber: request.body.accountNumber,
            bankCode: request.body.bankCode,
        })

        response.status(201).json({ mandate })
    }

     static async authenticateMandate(request, response) {
        const mandate = await MandateService.authenticateMandate({
            mandateId: request.body.mandateId,
            otp: request.body.otp,
        })

         response.json({ mandate })
     }

     static async getMandateStatus(request, response) {
        const mandate = await MandateService.mandateStatus({ mandateId: request.params.mandateId })
         if (!mandate) {
             return response.status(404).json({ message: 'Mandate not found.' })
         }
         response.json({ mandate })
     }

     static async submitDebitOrder(request, response) {
        const result = await MandateService.submitDebitCheck({
            mandateId: request.body.mandateId,
            amount: request.body.amount,
            dueDate: request.body.dueDate,
        })
         response.status(201).json({ result })
     }

     static async getDebitResult(request, response) {
        const result = await MandateService.debitCheckResult({ providerRef: request.params.providerRef })
         response.json({ result })
     }
}

export { DebitCheckController }