import {configuration} from "./configuration.js";
import mongoose from "mongoose";
import {Logger} from "./logger.js";


class DatabaseConnection {
    #isConnected
    #logger
    constructor() {
        this.#isConnected = false
        this.#logger = Logger.getLogger()
    }

    async createDatabaseConnection() {
        if (this.#isConnected) return
        if (!configuration.mongoUri) throw new Error('Mongo URI is missing')

        mongoose.set("strictQuery", true)

        let start = 1
        let stop = 5

        for (let attempt = start; attempt < stop; attempt++) {
            try {
                await mongoose.connect(configuration.mongoUri, {
                    autoIndex: configuration.env !== 'production'
                })
                this.#isConnected = true
                this.#logger.info(`Connected to database!`)
                break
            } catch (err) {
                this.#logger.error(`Database connection attempt ${attempt} failed: ${err.message}`)
                if (attempt === stop) throw err
                await new Promise(resolve => setTimeout(resolve, attempt * 2000))
            }
        }
    }

    getLogger() {
        return this.#logger
    }
}

export { DatabaseConnection }