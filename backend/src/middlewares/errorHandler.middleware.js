import sendResponse from "../utils/response.utils.js";

const errorHandler = (err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    return sendResponse(res, statusCode, {
        message: statusCode === 500
            ? "Internal Server Error"
            : err.message,
    });
};

export default errorHandler;
