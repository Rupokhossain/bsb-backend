import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import router from "./app/routes";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";

const app: Application = express();

app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Application API routes
app.use("/api/v1", router);

// Root healthcheck & welcome endpoint
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "🚀 Bangladesh Steel Builders Ltd. (BSB) / Nirman BSB API Server is Running!",
    version: "1.0.0",
    docs: {
      auth: "/api/v1/auth",
      services: "/api/v1/services",
      projects: "/api/v1/projects",
      leads: "/api/v1/leads",
      siteContent: "/api/v1/site-content",
      settings: "/api/v1/settings",
      dashboard: "/api/v1/dashboard/stats",
      upload: "/api/v1/upload/image",
    },
  });
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;
