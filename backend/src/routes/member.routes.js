import { Router } from "express";
import {
    getAllMembers,
    getMemberById,
    getMyProfile,
    updateMyProfile
} from "../controllers/member.controller.js";

import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateUpdateMember from "../validator/member.validator.js";

const router = Router();
router.get("/", authenticate, authorize("admin"), getAllMembers);

router.get("/me", authenticate, authorize("user", "admin"), getMyProfile);

router.get("/:id_member", authenticate, authorize("admin"), getMemberById);

router.put(
    "/me",
    authenticate,
    authorize("user", "admin"),
    validateRequest(validateUpdateMember),
    updateMyProfile
);

export default router;
