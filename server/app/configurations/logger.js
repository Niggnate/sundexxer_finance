import {createLogger, format, transports} from "winston";
import {configuration} from "./configuration.js";


class Logger {
    static getLogger() {
        return createLogger({
            level: configuration.logs.level,
            format: format.combine(format.timestamp(), format.errors({ stack: true }), format.json()),
            transports: [
                new transports.Console({ format: format.combine(format.colorize(), format.simple())}),
                new transports.File({ filename: "logs/error.log", level: "error" }),
                new transports.File({ filename: "logs/combined.log" }),
            ]
        })
    }
}

export { Logger }