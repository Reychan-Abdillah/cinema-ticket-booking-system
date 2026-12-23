import { Router } from "express";
import {
    createGenre,
    getAllGenres,
    updateGenre,
    deleteGenre
} from "../controllers/genre.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateGenre } from "../validator/genre.validation.js";

const router = Router()

router.post("/", validateRequest(validateGenre), createGenre)
router.get("/", getAllGenres)
router.patch("/:id_genre", validateRequest(validateGenre), updateGenre)
router.delete("/:id_genre", deleteGenre)
export default router
