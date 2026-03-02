import mongoose from "mongoose";


const PaymentSchema = new mongoose.Schema({
    loan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Loan',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    paidAt: {
        type: Date,
    },
    status: {
        type: String,
        enum: [
            'due',
            'paid',
            'late',
            'failed',
            'reversed'
        ],
        default: 'due'
    },
    provider: {
        type: String,
    },
    providerRef: {
        type: String,
    }
}, { timestamps: true })

const PaymentModel = mongoose.model('Payment', PaymentSchema)
export { PaymentModel }