


class HealthController {


    static async getHealthStatus(request, response) {
        response.json({
            "status": "OK",
            "uptime": process.uptime(),
            "ts": new Date().toISOString()
        })
    }
}

export { HealthController }