import { Router } from "express";
import {
    createStudioType,
    deleteStudioType,
    getAllStudioType,
    updateStudioType
} from "../controllers/studio_type.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import { validateCreateStudioType, validateUpdateStudioType } from "../validator/studio_type.validator.js";

const router = Router()
router.get("/", getAllStudioType)

router.post("/", authenticate, authorize("admin"),
    validateRequest(validateCreateStudioType), createStudioType)
router.patch("/:id_tipe_studio", authenticate, authorize("admin"),
    validateRequest(validateUpdateStudioType), updateStudioType)
router.delete("/:id_tipe_studio", authenticate, authorize("admin"),
    deleteStudioType)

export default router
