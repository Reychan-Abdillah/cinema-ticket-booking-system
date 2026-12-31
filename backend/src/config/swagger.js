import swaggerJsdoc from 'swagger-jsdoc';

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: "Cinema Ticket Booking System API",
            version: "1.0.0",
            description: "REST API documentation for Cinema Ticket Booking System.",
        },
        servers: [
            {
                url: BASE_URL || `http://localhost:${PORT}`,
                description: 'Development server',
            },
        ],
    },

    apis: ["../docs/API/*.yaml"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
