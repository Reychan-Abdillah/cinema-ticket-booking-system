import express from "express";
import errorHandler, { notFound } from "./middlewares/errorHandler.middleware.js";
import filmRoutes from "./routes/film.routes.js";

const app = express();

app.use(express.json());
app.use("/api/films", filmRoutes);


app.use(notFound)
app.use(errorHandler);

export default app;
