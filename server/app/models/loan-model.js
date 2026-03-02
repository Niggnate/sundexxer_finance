import mongoose from "mongoose";


const LoanSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    principal: { type: Number, required: true, min: 1 },
    interestRateAnnual: { type: Number, required: true },
    tenureMonths: { type: Number, required: true, min: 1 },
    emi: { type: Number, required: true },
    type: {
        type: String,
        enum: [
            'unsecured',
            'short-term',
            'mortgage',
            'credit-facility',
            'developmental',
            'other'
        ],
        default: 'unsecured'
    },
    status: {
        type: String,
        enum: [
            'pending',
            'approved',
            'rejected',
            'active',
            'closed',
            'arrears',
            'charged-off'
        ],
        default: 'pending'
    },
    initiationFee: { type: Number, default: 0 },
    serviceFeeMonthly: { type: Number, default: 0 },
    affordabilitySnapshot: { type: Object },
    riskDecision: { type: Object }
}, { timestamps: true })

const LoanModel = mongoose.model("Loan", LoanSchema)
export { LoanModel }