import mongoose from 'mongoose'

const AuditLogSchema = new mongoose.Schema({
    requestId: String,
    path: String,
    method: String,
    status: Number,
    ip: String,
    timestamp: Date,
    meta: Object,
})

const AuditLogModel = mongoose.model('AuditLog', AuditLogSchema)
export { AuditLogModel }