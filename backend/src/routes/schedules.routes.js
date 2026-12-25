import { Router } from "express"
import {
    createSchedule,
    deleteSchedule,
    getAllSchedules,
    getScheduleById
} from "../controllers/schedules.controller.js"
import validateRequest from "../middlewares/validateRequest.middleware.js"
import validateSchedule from "../validator/schedules.validator.js"
const router = Router()

router.post("/", validateRequest(validateSchedule), createSchedule)
router.get("/", getAllSchedules)
router.get("/:id_jadwal", getScheduleById)
router.delete("/:id_jadwal", deleteSchedule)
export default router
