import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import config from "../../config";

// Configure Cloudinary if credentials exist
if (
  config.cloudinary_cloud_name &&
  config.cloudinary_cloud_name !== "your_cloud_name" &&
  config.cloudinary_api_key &&
  config.cloudinary_api_key !== "your_api_key"
) {
  cloudinary.config({
    cloud_name: config.cloudinary_cloud_name,
    api_key: config.cloudinary_api_key,
    api_secret: config.cloudinary_api_secret,
  });
}

const uploadImage = async (file: Express.Multer.File) => {
  const isCloudinaryReady =
    config.cloudinary_cloud_name &&
    config.cloudinary_cloud_name !== "your_cloud_name" &&
    config.cloudinary_api_key &&
    config.cloudinary_api_key !== "your_api_key";

  if (isCloudinaryReady) {
    try {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "nirman-bsb",
      });
      // Clean up temporary local file
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      return {
        url: result.secure_url,
        publicId: result.public_id,
        storage: "cloudinary",
      };
    } catch (error) {
      console.warn("Cloudinary upload failed, falling back to local storage URL:", error);
    }
  }

  // Local storage fallback
  const filename = path.basename(file.path);
  return {
    url: `/uploads/${filename}`,
    filename,
    storage: "local",
  };
};

export const uploadService = {
  uploadImage,
};
