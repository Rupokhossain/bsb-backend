import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { uploadService } from "./upload.service";
import { AppError } from "../../utils/AppError";

const uploadImage = catchAsync(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new AppError(httpStatus.BAD_REQUEST, "Please provide an image file to upload!");
  }

  const result = await uploadService.uploadImage(req.file);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Image uploaded successfully!",
    data: result,
  });
});

export const uploadController = {
  uploadImage,
};
