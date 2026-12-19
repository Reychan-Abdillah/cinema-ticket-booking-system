// Membuat dan mengonfigurasi aplikasi Express
import express from "express";
import filmRoutes from "./routes/film.routes.js";

const app = express();

app.use(express.json());
app.use("/api/films", filmRoutes);

export default app;
