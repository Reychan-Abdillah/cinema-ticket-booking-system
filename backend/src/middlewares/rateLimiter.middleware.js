import { rateLimit } from "express-rate-limit";
import AppError from "../utils/appError.utils.js";



export const authLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: process.env.NODE_ENV === "production" ? 5 : 1000,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next) => {
        next(new AppError("Terlalu banyak percobaan login. Coba beberapa saat lagi", 429))
    }
})

export const apiLimit = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, next) => {
        next(new AppError("Terlalu banyak permintaan. Coba beberapa saat lagi", 429))
    }
})


