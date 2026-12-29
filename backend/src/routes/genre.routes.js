import { Router } from "express";
import {
    createGenre,
    deleteGenre,
    getAllGenres,
    updateGenre
} from "../controllers/genre.controller.js";

import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateGenre } from "../validator/genre.validation.js";

const router = Router();

router.get("/", getAllGenres);

router.post("/", authenticate, authorize("admin"), validateRequest(validateGenre), createGenre);
router.patch("/:id_genre", authenticate, authorize("admin"), validateRequest(validateGenre), updateGenre);
router.delete("/:id_genre", authenticate, authorize("admin"), deleteGenre);

export default router;
