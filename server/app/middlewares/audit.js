import { v4 as uuid } from 'uuid'
import {AuditLogModel} from "../models/audit-log.js";


class Audit {


    static attachRequestId(request, response, next) {
        request.requestId = request.headers['x-request-id'] || uuid()
        response.set('x-request-id', request.requestId)
        next()
    }

    static auditRequest(request, response, next) {
        const start = Date.now()
        const done = async () => {
            response.removeListener('finish', done)
            try {
                await AuditLogModel.create({
                    requestId: request.requestId,
                    path: request.originalUrl,
                    method: request.method,
                    status: request.statusCode,
                    ip: request.ip,
                    times: new Date(),
                    meta: {
                        durationMs: Date.now() - start
                    }
                })
            } catch (error) {

            }
        }
        response.on('finish', done)
        next()
    }
}

export { Audit }