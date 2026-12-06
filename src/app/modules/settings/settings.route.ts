import { Router } from "express";
import { settingsController } from "./settings.controller";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

router.get("/", settingsController.getCompanySettings);

router.patch(
  "/",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  settingsController.updateCompanySettings
);

router.put(
  "/",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  settingsController.updateCompanySettings
);

export const settingsRoutes = router;
