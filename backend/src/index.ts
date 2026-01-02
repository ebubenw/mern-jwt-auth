import "dotenv/config";
import express from "express";
import connectToDatabase from "./config/db.js";

import mongoose from "mongoose";
import cors from "cors";
import { APP_ORIGIN, NODE_ENV, PORT } from "./constants/env.js";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import catchErrors from "./utils/catchErrors.js";
import { OK } from "./constants/http.js";
import authRoutes from "./routes/auth.route.js";
import authenticate from "./middleware/authenticate.js";
import userRoutes from "./routes/user.routes.js";
import sessionRoutes from "./routes/session.route.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: APP_ORIGIN,
    credentials: true,
  })
);

app.use(cookieParser());

app.get("/", (req, res, next) => {
  res.status(OK).json({
    status: "healthy",
  });
});

app.use("/auth", authRoutes);

//protected routes
app.use("/user", authenticate, userRoutes);
app.use("/sessions", authenticate, sessionRoutes);

app.use(errorHandler);

app.listen(PORT, async () => {
  console.log(`server running on port ${PORT} in ${NODE_ENV} environment`);
  await connectToDatabase();
});
