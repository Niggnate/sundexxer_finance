


class AffordabilityService {

    static #getNorms() {
        return [
            { min: 0, max: 800, base: 0, factor: 1.00 },
            { min: 800.01, max: 6250, base: 800, factor: 0.0675 },
            { min: 6250.01, max: 25000, base: 1167.88, factor: 0.09 },
            { min: 25000.01, max: 50000, base: 2855.38, factor: 0.082 },
            { min: 50000.01, max: Infinity, base: 4905.38, factor: 0.0675 },
        ]
    }

    static minExpenseNorm(grossMonthly) {
        const norm = AffordabilityService.#getNorms().find(n => grossMonthly >= n.min && grossMonthly <= n.max)
        if (!norm) return 0
        return + (norm.base + (grossMonthly - Math.max(norm.min, 0)) * norm.factor).toFixed(2)
    }

    static discretionaryIncome({ grossMonthly, statutoryDeductionsMonthly, declaredNecessaryExpensesMonthly, otherDebitObligationsMonthly }) {
        const minNorm = AffordabilityService.minExpenseNorm(grossMonthly)
        const necessary = Math.max(declaredNecessaryExpensesMonthly || 0, minNorm)
        const deductions = grossMonthly - (statutoryDeductionsMonthly || 0) - necessary - (otherDebitObligationsMonthly || 0)
        return {
            deductions: + deductions.toFixed(2),
            minNorm,
            necessaryUsed: necessary,
        }
    }

    static canAfford({ proposedInstalment, ...rest }) {
        const { deductions, minNorm } = AffordabilityService.discretionaryIncome(rest)
        return {
            affordable: deductions >= proposedInstalment,
            deductions,
            minNorm,
        }
    }
}

export { AffordabilityService }