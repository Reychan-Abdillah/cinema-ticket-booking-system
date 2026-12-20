import { Router } from "express";
import { createFilm, deleteFilm, getAllFilms, getFilmByCode, updateFilm } from "../controllers/film.controller.js";
import validatePagination from "../middlewares/validatePagination.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateFilm from "../validator/filmCreate.validator.js";
import validateUpdateFilm from "../validator/filmUpdate.validator.js";

const router = Router();

router.post("/", validateRequest(validateCreateFilm), createFilm);
router.get("/", validatePagination, getAllFilms);
router.get("/:kode_film", getFilmByCode);
router.patch("/:kode_film", validateRequest(validateUpdateFilm), updateFilm)
router.delete("/:kode_film", deleteFilm)
export default router;
