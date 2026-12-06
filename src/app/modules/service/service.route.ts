import { Router } from "express";
import { serviceController } from "./service.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { serviceValidation } from "./service.validation";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

router.get("/", serviceController.getAllServices);
router.get("/slug/:slug", serviceController.getServiceBySlug);
router.get("/:id", serviceController.getServiceById);

router.post(
  "/",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  validateRequest(serviceValidation.createServiceSchema),
  serviceController.createService
);

router.patch(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  validateRequest(serviceValidation.updateServiceSchema),
  serviceController.updateService
);

router.delete(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  serviceController.deleteService
);

export const serviceRoutes = router;
