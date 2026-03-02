import {StatusCodes} from "http-status-codes";
import {Logger} from "../configurations/logger.js";


class ErrorMiddleware {

    static notFound(request, response, next) {
        response.status(StatusCodes.NOT_FOUND).json({ message: 'Not Found!' })
    }

    static errorHandler(error, request, response, next) {
        Logger.getLogger().error('Unhandled error occurred', {
            message: error.message,
            stack: error.stack,
        })
        response
            .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
            .json({ message: error.message || "Internal server error" })
    }
}

export { ErrorMiddleware }