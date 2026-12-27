import express from "express";
import errorHandler, { notFound } from "./middlewares/errorHandler.middleware.js";
import normalizeRequest from "./middlewares/normalized.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import filmRoutes from "./routes/film.routes.js";
import genreRoutes from "./routes/genre.routes.js";
import memberRoutes from "./routes/member.routes.js";
import schedules from "./routes/schedules.routes.js";
import seatRoutes from "./routes/seat.route.js";
import studioRoutes from "./routes/studio.routes.js";
import studioTypeRoutes from "./routes/studio_type.route.js";
import transactionRoutes from "./routes/transactions.routes.js";


const app = express();

app.use(express.json());
app.use(normalizeRequest);

app.use("/api/auth", authRoutes);

app.use("/api/films", filmRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/studio-types", studioTypeRoutes);
app.use("/api/studios", studioRoutes);
app.use("/api/studios/:id_studio/seats", seatRoutes);
app.use("/api/schedules", schedules)
app.use("/api/transactions", transactionRoutes)
app.use("/api/members", memberRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
