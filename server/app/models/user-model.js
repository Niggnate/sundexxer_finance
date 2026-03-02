import mongoose from "mongoose"
import bcrypt from "bcryptjs"


const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'agent', 'admin', 'compliance', 'collections'], default: 'user' },
    idNumber: String,
    phone: String,
    address: String,
}, { timestamps: true });

UserSchema.pre('save', async function(next){
    if (!this.isModified('password')) return
    this.password = await bcrypt.hash(this.password, 10)
})

UserSchema.methods.comparePassword = function(pw){
    return bcrypt.compare(pw, this.password)
}

const UserModel = mongoose.model('User', UserSchema)
export { UserModel }