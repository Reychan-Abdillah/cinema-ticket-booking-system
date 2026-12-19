import { Router } from "express";
import { createFilm } from "../controllers/film.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateFilm from "../validator/film.validator.js";

const router = Router();
router.post("/", validateRequest(validateCreateFilm), createFilm);
export default router;
