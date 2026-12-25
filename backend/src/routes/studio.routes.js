import { Router } from "express";
import {
    createStudio,
    deleteStudio,
    getAllStudios,
    getStudioById,
    updateStudio
} from "../controllers/studio.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateCreateStudio, validateUpdateStudio } from "../validator/studio.validator.js";

const router = Router()

router.post("/", validateRequest(validateCreateStudio), createStudio)
router.get("/", getAllStudios)
router.get("/:id_studio", getStudioById);
router.patch("/:id_studio", validateRequest(validateUpdateStudio), updateStudio)
router.delete("/:id_studio", deleteStudio)

export default router
