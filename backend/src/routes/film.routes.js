import { Router } from "express";
import { createFilm, getAllFilms } from "../controllers/film.controller.js";
import validatePagination from "../middlewares/validatePagination.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateFilm from "../validator/film.validator.js";

const router = Router();
router.post("/", validateRequest(validateCreateFilm), createFilm);
router.get("/", validatePagination, getAllFilms);
export default router;
