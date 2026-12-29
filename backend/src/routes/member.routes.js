import { Router } from "express";
import {
    getAllMembers,
    getMemberById,
    updateMember
} from "../controllers/member.controller.js";

import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateUpdateMember from "../validator/member.validator.js";

const router = Router();

router.get("/", authenticate, authorize("admin"), getAllMembers);

router.get("/:id_member", authenticate, authorize("admin", "user"), getMemberById);
router.put("/:id_member", authenticate, authorize("admin", "user"), validateRequest(validateUpdateMember),
    updateMember);

export default router;
