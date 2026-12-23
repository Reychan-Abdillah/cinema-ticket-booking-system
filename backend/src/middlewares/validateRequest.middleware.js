import AppError from "../utils/appError.utils.js";

// middleware factory
const validateRequest = (validator) => {
    return (req, res, next) => {
        const errors = validator(req.body ?? {})

        if (errors.length > 0) {
            throw new AppError(
                "Validasi request gagal",
                400,
                errors
            );
        }
        next()
    }
}

export default validateRequest
