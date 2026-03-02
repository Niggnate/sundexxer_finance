import {RateService} from "./rate-service.js";


class RiskService {

    static enforceRateCaps({ loanType, annualRate }) {
        const caps = RateService.maxRates()
        const map = {
            'mortgage': caps.mortgage,
            'credit-facility': caps.creditFacility,
            'unsecured': caps.unsecured,
            'developmental': caps.developmental,
            'short-term': null,
            'other': caps.other
        }
        const cap = map[loanType] ?? caps.other
        if (loanType === 'short-term') {
            return {
                ok: true,
                capInfo: {
                    monthlyFirst: caps.shortTermFirstMonthly,
                    monthlySubsequent: caps.shortTemSubsequentMonthly
                }
            }
        }
        const ok = annualRate <= cap
        return { ok, cap }
    }
}

export { RiskService }