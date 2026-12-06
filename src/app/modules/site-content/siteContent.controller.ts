import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { siteContentService } from "./siteContent.service";

const getAllSiteContents = catchAsync(async (req: Request, res: Response) => {
  const result = await siteContentService.getAllSiteContents();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Site contents retrieved successfully!",
    data: result,
  });
});

const getSiteContentBySection = catchAsync(async (req: Request, res: Response) => {
  const { section } = req.params;
  const result = await siteContentService.getSiteContentBySection(section as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Section content for "${section}" retrieved successfully!`,
    data: result,
  });
});

const updateSiteContentBySection = catchAsync(async (req: Request, res: Response) => {
  const { section } = req.params;
  const { data } = req.body;
  const result = await siteContentService.updateSiteContentBySection(
    section as string,
    data !== undefined ? data : req.body
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Section "${section}" updated successfully!`,
    data: result,
  });
});

export const siteContentController = {
  getAllSiteContents,
  getSiteContentBySection,
  updateSiteContentBySection,
};
