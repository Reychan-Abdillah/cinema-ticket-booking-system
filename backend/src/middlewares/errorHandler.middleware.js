import AppError from "../utils/appError.utils.js";
import jsend from "../utils/jsend.utils.js";

export const notFound = (req, res, next) => {
    throw new AppError(`Route ${req.method} ${req.originalUrl} tidak ditemukan`, 404)
};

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

    // (Opsional) Tambahan umum MySQL jika ada kolom UNIQUE (seperti email/kode)
    if (err.code === "ER_DUP_ENTRY") {
        err = new AppError("Data sudah terdaftar (duplikat)",
            409);
    }

    // 2. Baru ambil statusCode SETELAH proses normalisasi error di atas
    const statusCode = err.statusCode || 500;

    // 3. Jika error 4xx (Client / Operational Error), gunakan jsend.fail
    if (statusCode >= 400 && statusCode < 500) {
        return jsend.fail(res, {
            message: err.message,
            ...(err.errors && { errors: err.errors }),
        }, statusCode);
    }

    // 4. Jika error 500 (Server Error), samarkan pesan jika bukan operational error
    return jsend.error(res, {
        message: err.isOperational ? err.message : "Internal Server Error",

    }, statusCode);
};

export default errorHandler;

