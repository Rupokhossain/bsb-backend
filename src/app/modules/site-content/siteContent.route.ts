import { Router } from "express";
import { siteContentController } from "./siteContent.controller";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

router.get("/", siteContentController.getAllSiteContents);
router.get("/:section", siteContentController.getSiteContentBySection);

router.patch(
  "/:section",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  siteContentController.updateSiteContentBySection
);

router.put(
  "/:section",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  siteContentController.updateSiteContentBySection
);

export const siteContentRoutes = router;
