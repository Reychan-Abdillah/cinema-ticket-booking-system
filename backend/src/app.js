import cookieParser from "cookie-parser";
import express from "express";
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from "./config/swagger.js";
import errorHandler, { notFound } from "./middlewares/errorHandler.middleware.js";
import normalizeRequest from "./middlewares/normalized.middleware.js";
import { apiLimit } from "./middlewares/rateLimiter.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import filmRoutes from "./routes/film.routes.js";
import genreRoutes from "./routes/genre.routes.js";
import memberRoutes from "./routes/member.routes.js";
import scheduleRoutes from "./routes/schedule.routes.js";
import seatRoutes from "./routes/seat.route.js";
import studioRoutes from "./routes/studio.routes.js";
import studioTypeRoutes from "./routes/studio_type.route.js";
import transactionRoutes from "./routes/transaction.routes.js";

const app = express();

app.set("trust proxy", 1);
app.use("/api", apiLimit)
app.use(cookieParser());
app.use(express.json());
if (process.env.NODE_ENV !== "production") {
    console.log(process.env.NODE_ENV)
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.use(normalizeRequest);

app.use("/api/auth", authRoutes);

app.use("/api/films", filmRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/studio-types", studioTypeRoutes);
app.use("/api/studios", studioRoutes);
app.use("/api/studios/:id_studio/seats", seatRoutes);
app.use("/api/transactions", transactionRoutes)
app.use("/api/schedules", scheduleRoutes)
app.use("/api/members", memberRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
