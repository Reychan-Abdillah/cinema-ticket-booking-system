import AppError from "../utils/appError.utils.js";

const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        const role = req.user.role
        if (!allowedRoles.includes(role)) {
            throw new AppError("Anda tidak memiliki akses", 403);
        }
        next()
    }

}
export default authorize
