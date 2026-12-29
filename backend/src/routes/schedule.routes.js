import { Router } from "express";
import {
    createSchedule,
    deleteSchedule,
    getAllSchedules,
    getScheduleById
} from "../controllers/schedule.controller.js";

import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorization.middleware.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateSchedule from "../validator/schedule.validator.js";

const router = Router();

router.get("/", getAllSchedules);
router.get("/:id_jadwal", getScheduleById);

router.post("/", authenticate, authorize("admin"), validateRequest(validateSchedule), createSchedule);
router.delete("/:id_jadwal", authenticate, authorize("admin"), deleteSchedule);

export default router;
