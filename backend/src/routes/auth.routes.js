import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import {
    validateLogin,
    validateRegister
} from "../validator/auth.validator.js";

const router = Router();

router.post("/register", validateRequest(validateRegister), register);
router.post("/login", validateRequest(validateLogin), login);

export default router;
