import {MandateModel} from "../models/mandate-model.js";


class MandateService {


    static async initiateMandate({ user, loan, accountNumber, bankCode }) {
        return await MandateModel.create({
            user,
            loan,
            mandateId: `M-${Date.now()}`,
            status: 'initiated',
            meta: {
                bankCode,
                accountNumber: "****" + String(accountNumber).slice(-4)
            }
        })
    }

     static async authenticateMandate({ mandateId, otp }){
        return MandateModel.findOneAndUpdate({ mandateId }, { status: 'authenticated' }, { new: true })
     }

     static async mandateStatus({ mandateId }) {
        return MandateModel.findOne({ mandateId })
     }

     static async submitDebitCheck({ mandateId, amount, dueDate }) {
        return {
            mandateId,
            amount,
            dueDate,
            status: 'submitted',
        }
     }

     static async debitCheckResult({ providerRef }) {
        return {
            providerRef,
            status: 'paid',
        }
     }
}


export { MandateService }