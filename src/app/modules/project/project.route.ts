import { Router } from "express";
import { projectController } from "./project.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { projectValidation } from "./project.validation";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);

router.post(
  "/",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  validateRequest(projectValidation.createProjectSchema),
  projectController.createProject
);

router.patch(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  validateRequest(projectValidation.updateProjectSchema),
  projectController.updateProject
);

router.delete(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  projectController.deleteProject
);

export const projectRoutes = router;
