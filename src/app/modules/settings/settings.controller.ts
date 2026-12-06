import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { settingsService } from "./settings.service";

const getCompanySettings = catchAsync(async (req: Request, res: Response) => {
  const result = await settingsService.getCompanySettings();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Company settings retrieved successfully!",
    data: result,
  });
});

const updateCompanySettings = catchAsync(async (req: Request, res: Response) => {
  const result = await settingsService.updateCompanySettings(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Company settings updated successfully!",
    data: result,
  });
});

export const settingsController = {
  getCompanySettings,
  updateCompanySettings,
};
