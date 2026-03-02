import {UserModel} from "../models/user-model.js";
import {LoanModel} from "../models/loan-model.js";
import {PaymentModel} from "../models/payment-model.js";


class AdminController {


    static async dashboard(request, response) {
        const [users, loans, payments] = await Promise.all([
            UserModel.countDocuments(),
            LoanModel.countDocuments(),
            PaymentModel.countDocuments()
        ])

        response.json({
            users,
            loans,
            payments
        })

    }

    static async listUsers(request, response) {
        const users = await UserModel.select('-password').limit(500)
        response.json({ users })
    }

    static async listAllLoans(request, response) {
        const loans = await LoanModel.find().sort({ createdAt: -1 }).limit(500)
        response.json({ loans })
    }

    static async listPayments(request, response) {
        const payments = await PaymentModel.find().sort({ createdAt: -1 }).limit(500)
        response.json({ payments })
    }
}

export { AdminController }