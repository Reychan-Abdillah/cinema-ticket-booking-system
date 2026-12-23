import { Router } from "express";
import {
    createStudioType,
    deleteStudioType,
    getAllStudioType,
    updateStudioType
} from "../controllers/studio_type.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateCreateStudioType, validateUpdateStudioType } from "../validator/studio_type.validator.js";

const router = Router()
router.post("/", validateRequest(validateCreateStudioType), createStudioType)
router.get("/", getAllStudioType)
router.patch("/:id_tipe_studio", validateRequest(validateUpdateStudioType), updateStudioType)
router.delete("/:id_tipe_studio", deleteStudioType)

export default router
