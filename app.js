import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./src/routes/authRoutes.js";
import loanRoutes from "./src/routes/loanRoutes.js";
import applicantRoutes from "./src/routes/applicantRoutes.js";
import documentRoutes from "./src/routes/documentRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("src/uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/loan", loanRoutes);
app.use("/api/applicants", applicantRoutes);
app.use("/api/documents", documentRoutes);

export default app;
