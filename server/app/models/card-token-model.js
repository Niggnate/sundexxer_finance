import mongoose from "mongoose";


const CardTokenSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    provider: String,
    token: String,
    brand: String,
    last4: String,
    expMonth: Number,
    expYear: Number,
}, { timestamps: true })

const CardTokenModel = mongoose.model('CardToken', CardTokenSchema)
export {CardTokenModel}