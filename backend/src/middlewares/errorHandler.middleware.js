import sendResponse from "../utils/response.utils.js";

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    return sendResponse(res, statusCode, {
        message: err.message || "Internal Server Error",
    });
};

export default errorHandler;
