import { Router } from "express";
import { dashboardController } from "./dashboard.controller";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

router.get(
  "/stats",
  auth(Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF),
  dashboardController.getDashboardStats
);

export const dashboardRoutes = router;
