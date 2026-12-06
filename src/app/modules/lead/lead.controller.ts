import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { leadService } from "./lead.service";

const createLead = catchAsync(async (req: Request, res: Response) => {
  const result = await leadService.createLead(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Thank you! Your inquiry has been submitted successfully.",
    data: result,
  });
});

const getAllLeads = catchAsync(async (req: Request, res: Response) => {
  const result = await leadService.getAllLeads(req.query as any);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Leads retrieved successfully!",
    meta: result.meta,
    data: result.data,
  });
});

const getLeadById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await leadService.getLeadById(id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Lead details retrieved successfully!",
    data: result,
  });
});

const updateLead = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await leadService.updateLead(id as string, req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Lead updated successfully!",
    data: result,
  });
});

const deleteLead = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await leadService.deleteLead(id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Lead deleted successfully!",
    data: result,
  });
});

export const leadController = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
};
