import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import swaggerUi from "swagger-ui-express"

import "dotenv/config.js"
import {ServerEngine} from "./engine/server-engine.js";
import {configuration} from "./configurations/configuration.js";
import {Audit} from "./middlewares/audit.js";
import {UserRoute} from "./routes/user-route.js";
import {AuthenticationRoute} from "./routes/authentication-route.js";
import {LoanRoute} from "./routes/loan-route.js";
import {PaymentRoute} from "./routes/payment-route.js";
import {DebitCheckRoute} from "./routes/debit-check-route.js";
import {AffordabilityRoute} from "./routes/affordability-route.js";
import {AdminRoute} from "./routes/admin-route.js";
import {WebhooksRoute} from "./routes/webhooks-route.js";
import {HealthRoute} from "./routes/health-route.js";
import {Swagger} from "./configurations/swagger.js";
import {ErrorMiddleware} from "./middlewares/error-middleware.js";

const port = configuration.port
const app = express()
const server = new ServerEngine(app)

// Routes
const userRoutes = new UserRoute()
const authenticationRoutes = new AuthenticationRoute()
const loanRoutes = new LoanRoute()
const paymentRoutes = new PaymentRoute()
const debitCheckRoutes = new DebitCheckRoute()
const affordabilityRoutes = new AffordabilityRoute()
const adminRoutes = new AdminRoute()
const webhookRoutes = new WebhooksRoute()
const healthRoutes = new HealthRoute()

// Server[use()]
server.useWith(
    helmet(),
    express.json({ limit: '1mb' }),
    express.urlencoded({ extended: true }),
    compression(),
    rateLimit({ windowMs: 15 * 60 * 1000, max: 1000 }),
    morgan('combined'),
    Audit.attachRequestId,
    Audit.auditRequest
)
server.useWithCors(cors)
server.useWithParams('/uploads', express.static('uploads'))

server.useWithParams("/api/v1/authentication", authenticationRoutes.getRouter())
server.useWithParams("/api/v1/users", userRoutes.getRouter())
server.useWithParams('/api/v1/loans', loanRoutes.getRouter())
server.useWithParams('/api/v1/payments', paymentRoutes.getRouter())
server.useWithParams('/api/v1/debit-check', debitCheckRoutes.getRouter())
server.useWithParams("/api/v1/affordability", affordabilityRoutes.getRouter())
server.useWithParams('/api/v1/admin', adminRoutes.getRouter())
server.useWithParams('/api/v1/webhooks', webhookRoutes.getRouter())
server.useWithParams("/api/v1/health", healthRoutes.getRouter())

server.use3rd('/api/docs', swaggerUi.serve, swaggerUi.setup(Swagger.getSpecs()))

server.useWith(ErrorMiddleware.notFound, ErrorMiddleware.errorHandler)

server.createConnection(port)