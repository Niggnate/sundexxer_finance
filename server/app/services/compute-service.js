


class ComputeService {



    static computeEMI(principal, interestRateAnnual, tenureMonths) {
        const rate = (interestRateAnnual / 12) / 100
        if (rate === 0) return + (principal / tenureMonths).toFixed(2)

        const emi = principal * rate * Math.pow(1 + rate, tenureMonths) / (Math.pow(1 + rate, tenureMonths) - 1)
        return + emi.toFixed(2)
    }

    static amortization(principal, interestRateAnnual, tenureMonths, startDate = new Date()) {
        const rate = (interestRateAnnual / 12) / 100
        const emi = ComputeService.computeEMI(principal, interestRateAnnual, tenureMonths)

        const schedule = []
        let balance = principal
        for (let i = 1; i < tenureMonths; i++) {
            const interest = + (balance * rate).toFixed(2)
            const principalPaid = + (emi - interest).toFixed(2)
            balance = + (balance - principalPaid).toFixed(2)

            const dueDate = new Date(startDate)
            dueDate.setMonth(dueDate.getMonth() + i)

            schedule.push({
                instalment: i,
                dueDate,
                principal: principalPaid,
                interest,
                emi,
                balance: Math.max(balance, 0)
            })
        }

        return { emi, schedule }
    }
}

export { ComputeService }