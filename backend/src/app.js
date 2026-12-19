import express from "express";
import filmRoutes from "./routes/film.routes.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

const app = express();

app.use(express.json());
app.use("/api/films", filmRoutes);
app.use(errorHandler);

export default app;
