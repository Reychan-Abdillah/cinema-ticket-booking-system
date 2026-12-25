import { Router } from "express";
import {
    getSeatByStudioId,
    setSeats
} from "../controllers/seat.controller.js";
import validateRequest from "../middlewares/validateRequest.middleware.js";
import validateSetSeats from "../validator/seat.validator.js";

const router = Router({ mergeParams: true });

router.get("/", getSeatByStudioId);
router.put("/", validateRequest(validateSetSeats), setSeats);

export default router;
