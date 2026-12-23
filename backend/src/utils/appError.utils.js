class AppError extends Error {
    constructor(message, statusCode, errors = null) {

        super(message);

        this.statusCode = statusCode;
        this.errors = errors;
        // menandai error disengaja
        this.isOperational = true;


        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError
