import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { uploadController } from "./upload.controller";
import { auth } from "../../middlewares/checkAuth";
import { Role } from "../../../generated/client/enums";

const router = Router();

// Ensure local uploads directory exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `bsb-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

router.post(
  "/image",
  auth(Role.SUPER_ADMIN, Role.ADMIN),
  upload.single("image"),
  uploadController.uploadImage
);

export const uploadRoutes = router;
