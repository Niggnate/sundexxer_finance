import {AffordabilityService} from "../services/affordability-service.js";


class AffordabilityController {


    static async assess(request, response) {
        const {
            grossMonthly,
            statutoryDeductionsMonthly,
            declaredNecessaryExpensesMonthly,
            otherDebitObligationsMonthly,
            proposedInstalmentsMonthly,
        } = request.body

        const deductions = AffordabilityService.discretionaryIncome({
            grossMonthly,
            statutoryDeductionsMonthly,
            declaredNecessaryExpensesMonthly,
            otherDebitObligationsMonthly
        })

        const decision = AffordabilityService.canAfford({
            ...deductions,
            proposedInstalmentsMonthly,
        })

        response.json({
            assessment: {
                ...deductions,
                decision
            }
        })
    }
}

export { AffordabilityController }