import { Router } from "express";
import { createFilm, deleteFilm, getAllFilms, getFilmByCode, updateFilm } from "../controllers/film.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validatePagination from "../middlewares/validatePagination.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateCreateFilm from "../validator/filmCreate.validator.js";
import validateUpdateFilm from "../validator/filmUpdate.validator.js";

const router = Router();
router.get("/", validatePagination, getAllFilms);
router.get("/:kode_film", getFilmByCode);

router.post("/", authenticate, authorize("admin"), validateRequest(validateCreateFilm), createFilm);
router.patch("/:kode_film", authenticate, authorize("admin"), validateRequest(validateUpdateFilm), updateFilm)
router.delete("/:kode_film", authenticate, authorize("admin"), deleteFilm)
export default router;
