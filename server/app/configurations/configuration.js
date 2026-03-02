

const configuration = {
    env: process.env.REACT_SERVER_NODE_ENV || 'development',
    port: parseInt(process.env.REACT_SERVER_PORT || "5000", 10),
    mongoUri: process.env.REACT_SERVER_MONGO_DB_URI,
    jwt: {
        secret: process.env.REACT_SERVER_JWT_SECRET_TOKEN,
        expiresIn: process.env.REACT_SERVER_JWT_EXPIRES || "8h",
    },
    encryptionKeyHex: process.env.REACT_SERVER_ENCRYPTION_KEY,
    notify: {
        fromEmail: process.env.REACT_SERVER_NOTIFY_FROM_EMAIL
    },
    provider: {
        mode: process.env.REACT_SERVER_PROVIDER_MODE || "sandbox",
        apiKey: process.env.REACT_SERVER_PROVIDER_API_KEY || "test",
    },
    logs: {
        level: process.env.REACT_SERVER_LOG_LEVEL || 'info',
    },

    gateway: {
        paystack: {
            secret: process.env.REACT_SERVER_PAYSTACK_SECRET_TOKEN
        },
        stripe: {
            secret: process.env.REACT_SERVER_STRIPE_SECRET_TOKEN
        }
    }
}

export { configuration }