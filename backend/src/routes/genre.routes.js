import { Router } from "express";
import {
    createGenre
} from "../controllers/genre.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateGenre } from "../validator/genre.validation.js";

const router = Router()

router.post("/", validateRequest(validateGenre), createGenre)

export default router
