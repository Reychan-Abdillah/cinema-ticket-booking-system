import { Router } from "express";
import { createFilm } from "../controllers/film.controller.js";

const router = Router();
router.post("/", createFilm);
export default router;
