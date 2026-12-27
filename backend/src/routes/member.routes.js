import { Router } from "express";
import {
    createMember,
    deleteMember,
    getAllMembers,
    getMemberById,
    updateMember
} from "../controllers/member.controller.js";
import {
    validateCreateMember,
    validateUpdateMember
} from "../validators/member.validator.js";

import validateRequest from "../middlewares/validateRequest.middleware.js";

const router = Router();

router.post("/", validateRequest(validateCreateMember), createMember);
router.get("/", getAllMembers);
router.get("/:id_member", getMemberById);
router.put("/:id_member", validateRequest(validateUpdateMember), updateMember);
router.delete("/:id_member", deleteMember);

export default router;
