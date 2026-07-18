const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'User Payout Management System API',
            version: '1.0.0',
            description: 'API documentation for the User Payout Management System',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server',
            },
        ],
    },
    apis: ['./routes/*.js'],
}

const specs = swaggerJsdoc(options);

module.exports = specs;