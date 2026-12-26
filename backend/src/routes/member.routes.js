
import { Router } from "express";
import {
    createMember,
    deleteMember,
    getAllMembers,
    getMemberById,
    updateMember
} from "../controllers/member.controller.js";

const router = Router();

router.post("/", createMember);
router.get("/", getAllMembers);
router.get("/:id_member", getMemberById);
router.put("/:id_member", updateMember);
router.delete("/:id_member", deleteMember);

export default router;
