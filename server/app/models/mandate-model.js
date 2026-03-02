import mongoose from "mongoose";


const MandateSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
    ,
    loan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Loan"
    },
    provider: {
        type: String,
        default: "debit-check"
    },
    mandateId: {
        type: String
    },
    status: {
        type: String,
        enum: [
            'initiated',
            'authenticated',
            'active',
            'canceled',
            'failed'
        ],
        default: 'initiated'
    },
    meta: Object,
}, { timestamps: true })

const MandateModel = mongoose.model("Mandate", MandateSchema)
export { MandateModel }