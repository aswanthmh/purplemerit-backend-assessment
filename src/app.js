import express from "express";
import cors from "cors";
import helmet from "helmet";

// Routes
import authRoutes from "./auth/auth.routes.js";
import projectsRoutes from "./projects/projects.routes.js";
import workspaceRoutes from "./workspace/workspace.routes.js";
import jobsRoutes from "./jobs/jobs.routes.js";

// Middleware
import { logger } from "./middleware/logger.js";

// Docs
import { setupDocs } from "./docs/swagger.js";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(logger);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/workspace", workspaceRoutes);
app.use("/api", jobsRoutes);

// Swagger Docs
setupDocs(app);

export default app;

