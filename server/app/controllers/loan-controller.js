import {RiskService} from "../services/risk-service.js";
import {ComputeService} from "../services/compute-service.js";
import {LoanModel} from "../models/loan-model.js";
import {PaymentModel} from "../models/payment-model.js";


class LoanController {


    static async createLoan(request, response) {
        const { principal, interestRateAnnual, tenureMonths, type } = request.body
        console.log(request.body)
        const userId = request.body.userId || request.user.id
        const cap = RiskService.enforceRateCaps({
            loanType: type || 'unsecured',
            annualRate: interestRateAnnual
        })

        if (!cap.ok) {
            return response.status(400).send({
                message: `Rate exceeds cap (${cap.cap}% p.a)`
            })
        }

        const emi = ComputeService.computeEMI(principal, interestRateAnnual, tenureMonths)
        const loan = await LoanModel.create({
            user: userId,
            principal,
            interestRateAnnual,
            tenureMonths,
            emi,
            type: type || 'unsecured',
            status: 'pending',
        })

        const { schedule } = ComputeService.amortization(principal, interestRateAnnual, tenureMonths)
        await PaymentModel.insertMany(schedule.map(s => ({
            loan: loan._id,
            amount: s.emi,
            dueDate: s.dueDate,
            status: 'due'
        })))

        response.status(201).json({
            loanId: loan._id,
            emi
        })
    }


    static async listLoans(request, response) {
        const filter = request.user.role === "user" ? { user: request.user.id } : {}
        const loans = await LoanModel.find(filter).sort({ date: -1 })
        response.json({ loans })
    }

    static async getLoan(request, response) {
        const loan = await LoanModel.findById(request.params.id)
        if (!loan) {
            return response.status(404).send({
                message: `No loan with id ${request.params.id} found.`
            })
        }
        response.json({ loan })
    }

    static async updateLoan(request, response) {
        const loan = await LoanModel.findByIdAndUpdate(request.params.id, request.body, {
            new: true
        })
        if (!loan) {
            return response.status(404).send({
                message: `No loan with id ${request.params.id} found.`
            })
        }
        response.json({ loan })
    }
}


export { LoanController }