import {DatabaseConnection} from "../app/configurations/database-connection.js";
import {UserModel} from "../app/models/user-model.js";
import {Logger} from "../app/configurations/logger.js";
import "dotenv/config.js"
import mongoose from "mongoose";
import {configuration} from "../app/configurations/configuration.js";


class Seed {
    constructor() {

    }

    async createConnection() {
        const url = "mongodb://127.0.0.1:27017/sundexxer_finance_db"
        await mongoose.connect(url, {
            autoIndex: configuration.env !== "production",
        })
    }

    async seed() {
        await this.createConnection()
        const email = "admin40@sundexxer.africa"
        const exists = await UserModel.findOne({ email })
        if (!exists) {
            await UserModel.create({
                name: "admin40",
                email,
                password: "admin40@12345",
                role: "admin"
            })
        } else {
            console.log("Admin user already exists")
        }
        process.exit(0)
    }
}

const seed = new Seed()

seed.seed()
.then(() => Logger.getLogger().info('Admin seeded'))
.catch((err) => Logger.getLogger().error(err))