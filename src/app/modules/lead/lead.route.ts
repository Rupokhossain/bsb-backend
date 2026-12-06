import { Router } from "express";
import { leadController } from "./lead.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { leadValidation } from "./lead.validation";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

// Public submission from contact / quotation modal
router.post(
  "/",
  validateRequest(leadValidation.createLeadSchema),
  leadController.createLead
);

// Staff and Admin CRM management
router.get(
  "/",
  auth(Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF),
  leadController.getAllLeads
);

router.get(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF),
  leadController.getLeadById
);

router.patch(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN, Role.STAFF),
  validateRequest(leadValidation.updateLeadSchema),
  leadController.updateLead
);

router.delete(
  "/:id",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  leadController.deleteLead
);

export const leadRoutes = router;
