import jwt from 'jsonwebtoken'
import {configuration} from "../configurations/configuration.js";


class Authentication {

    static authenticate(required) {
        return (request, response, next) => {
            const authorization = request.headers.authorization || ''
            const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : null
            if (!token) {
                if (required) return response.status(401).json({ message: 'No token provided' })
                next()
            }

            try {
                request.user = jwt.verify(token, configuration.jwt.secret)
                next()
            } catch (error) {
                response.status(401).json({ message: "Invalid token" })
            }
        }
    }

    static permit(...roles) {
        return (request, response, next) => {
            if (!request.user || !roles.includes(request.user.role)) return response.status(403).json({ message: 'Failed to permit' })
            next()
        }
    }
}

export { Authentication }