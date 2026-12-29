import swaggerJsdoc from 'swagger-jsdoc';

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Documentation',
            version: '1.0.0',
            description: 'Dokumentasi REST API Aplikasi',
        },
        servers: [
            {
                url: BASE_URL || `http://localhost:${PORT}`,
                description: 'Development server',
            },
        ],
    },

    apis: ["../docs/*.yaml"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
