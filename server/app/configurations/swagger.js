import swaggerJSDoc from 'swagger-jsdoc'


class Swagger {


    static getSpecs() {
        return swaggerJSDoc({
            definition: {
                openapi: '3.0.0',
                info: {
                    title: 'Sundexxer Finances',
                    version: '1.0.0',
                },
                servers: [
                    { url: '/' }
                ]
            },
            apis: [
                './app/routes/*.js',
                './app/models/*.js'
            ]
        })
    }
}

export { Swagger }