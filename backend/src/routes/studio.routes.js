import { Router } from "express";
import {
    createStudio,
    deleteStudio,
    getAllStudios,
    getStudioById,
    updateStudio
} from "../controllers/studio.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateCreateStudio, validateUpdateStudio } from "../validator/studio.validator.js";

const router = Router()
router.get("/", getAllStudios)
router.get("/:id_studio", getStudioById);

router.post("/", authenticate, authorize("admin"),
    validateRequest(validateCreateStudio), createStudio)
router.patch("/:id_studio", authenticate, authorize("admin"),
    validateRequest(validateUpdateStudio), updateStudio)
router.delete("/:id_studio", authenticate, authorize("admin"),
    deleteStudio)

export default router
