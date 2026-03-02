


class RateService {



    static getRepo() {
        return 8.25
    }

    static maxRates() {
        const repoRate = RateService.getRepo()
        return {
            mortgage: repoRate + 12,
            creditFacility: repoRate + 24,
            unsecured: repoRate + 21,
            developmental: repoRate + 27,
            other: repoRate + 17,
            shortTermFirstMonthly: 5,
            shortTemSubsequentMonthly: 3,
            incidentalMonthly: 2
        }
    }

    static maxInitiationFees() {
        return {
            mortgage: {
                base: 1100,
                percentExcess: 10,
                cap: 5250
            },
            creditFacility: {
                base: 165,
                percentExcess: 10,
                cap: 1050
            },
            unsecured: {
                base: 165,
                percentExcess: 10,
                cap: 1050
            },
            developmentalSmallBiz: {
                base: 275,
                percentExcess: 10,
                cap: 2600
            },
            developmentalLowIncome: {
                base: 550,
                percentExcess: 10,
                cap: 2600
            },
            shortTerm: {
                base: 165,
                percentExcess: 10,
                cap: 1050
            },
            other: {
                base: 165,
                percentExcess: 10,
                cap: 1050
            },
            incidental: {
                base: 0,
                percentExcess: 0,
                cap: 0
            }
        }
    }
}

export { RateService }