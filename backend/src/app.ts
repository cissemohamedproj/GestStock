
import express, { Application, Request, Response } from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app: Application = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Route de test
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API is running successfully",
  });
});

// Route de santé
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    status: "healthy",
  });
});

export default app;
