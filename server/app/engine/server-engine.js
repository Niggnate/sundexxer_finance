import {DatabaseConnection} from "../configurations/database-connection.js";


class ServerEngine {
    #app
    #databaseConnection
    #allowedOrigins

    constructor(app) {
        this.#app = app
        this.#databaseConnection = new DatabaseConnection()
        this.#allowedOrigins = ["*", "http://localhost:3000", "http://localhost:8080", "http://localhost:5173/"];
    }

    useWith(...args) {
        for (let i = 0; i < args.length; i++) {
            const arg = args[i]
            this.#app.use(arg)
        }
    }

    useWithCors(cors) {
        this.#app.use(cors({
            origin: (orig, callback) => {
                if (!orig || !this.#allowedOrigins.includes(orig)) {
                    callback(null, true)
                } else {
                    callback(new Error(`Origin: ${orig} is not allowed`))
                }
            },
            credentials: true,
        }))
    }

    useWithParams(route, params){
        this.#app.use(route, params)
    }

    use3rd(route, params, third){
        this.#app.use(route, params, third)
    }

    useRouter(path, router) {}

    createConnection(port) {
        this.#databaseConnection.createDatabaseConnection()
            .then(() => {
                this.#app.listen(port, () => this.#databaseConnection.getLogger().info(`Server is listening on port ${port}`))
            })
            .catch((err) => {
                this.#databaseConnection.getLogger().error("Startup failed with message: " + err.message)
                process.exit(1)
            })
    }
}

export { ServerEngine }