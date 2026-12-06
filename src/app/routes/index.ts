import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route";
import { serviceRoutes } from "../modules/service/service.route";
import { projectRoutes } from "../modules/project/project.route";
import { leadRoutes } from "../modules/lead/lead.route";
import { siteContentRoutes } from "../modules/site-content/siteContent.route";
import { settingsRoutes } from "../modules/settings/settings.route";
import { dashboardRoutes } from "../modules/dashboard/dashboard.route";
import { uploadRoutes } from "../modules/upload/upload.route";

const router = Router();

const moduleRoutes = [
  { path: "/auth", route: authRoutes },
  { path: "/services", route: serviceRoutes },
  { path: "/projects", route: projectRoutes },
  { path: "/leads", route: leadRoutes },
  { path: "/site-content", route: siteContentRoutes },
  { path: "/settings", route: settingsRoutes },
  { path: "/dashboard", route: dashboardRoutes },
  { path: "/upload", route: uploadRoutes },
];

moduleRoutes.forEach((item) => {
  router.use(item.path, item.route);
});

export default router;
