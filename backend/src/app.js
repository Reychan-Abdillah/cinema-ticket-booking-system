import express from "express";
import errorHandler, { notFound } from "./middlewares/errorHandler.middleware.js";
import filmRoutes from "./routes/film.routes.js";
import genreRoutes from "./routes/genre.routes.js";
import studioTypeRoutes from "./routes/studio_type.route.js";

const app = express();

app.use(express.json());
app.use("/api/films", filmRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/studio-types", studioTypeRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
