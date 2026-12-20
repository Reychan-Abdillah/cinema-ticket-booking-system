import AppError from "../utils/appError.js";
import sendResponse from "../utils/response.utils.js";

const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (err.code === "ER_ROW_IS_REFERENCED_2") {
        err = new AppError(
            "Data tidak dapat dihapus karena masih berelasi dengan data lain",
            409
        );
    }

    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        err = new AppError(
            "Data referensi tidak ditemukan",
            400
        );
    }

    const statusCode = err.statusCode || 500;

    return sendResponse(res, statusCode, {
        message: statusCode === 500
            ? "Internal Server Error"
            : err.message,
    });
};

export default errorHandler;
