import jwt from "jsonwebtoken";
import AppError from "../utils/appError.utils.js";

const authenticate = (req, res, next) => {
    const token = req.cookies?.accessToken
    if (!token) {
        throw new AppError("Silahkan login terlebih dahulu", 401)
    }
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
}

export default authenticate;

