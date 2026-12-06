import httpStatus from "http-status";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { LeadStatus } from "../../../generated/client/enums";
import { ILeadCreateInput, ILeadUpdateInput } from "./lead.interface";

const generateLeadNumber = async (): Promise<string> => {
  // Query existing lead numbers to find the true maximum sequence number
  const existingLeads = await prisma.lead.findMany({
    select: { leadNumber: true },
  });

  let maxNum = 1000;
  for (const item of existingLeads) {
    if (item.leadNumber) {
      const match = item.leadNumber.match(/\d+/);
      if (match) {
        const parsed = parseInt(match[0], 10);
        if (!isNaN(parsed) && parsed > maxNum) {
          maxNum = parsed;
        }
      }
    }
  }

  // Double check candidate uniqueness in database
  let candidateNum = maxNum + 1;
  while (true) {
    const candidate = `LEAD-${candidateNum}`;
    const exists = await prisma.lead.findUnique({
      where: { leadNumber: candidate },
      select: { id: true },
    });
    if (!exists) {
      return candidate;
    }
    candidateNum++;
  }
};

const createLead = async (payload: ILeadCreateInput) => {
  let attempts = 0;
  const maxAttempts = 5;

  while (attempts < maxAttempts) {
    try {
      const leadNumber = await generateLeadNumber();

      const lead = await prisma.lead.create({
        data: {
          leadNumber,
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          projectType: payload.projectType || "General Consultation",
          location: payload.location || "Bangladesh",
          budget: payload.budget || "Custom",
          message: payload.message || "Consultation inquiry from website",
          status: LeadStatus.NEW,
        },
      });

      return lead;
    } catch (error: any) {
      attempts++;
      // If a concurrent collision occurs on unique leadNumber (Prisma P2002), retry with fresh candidate
      if (error?.code === "P2002" && attempts < maxAttempts) {
        continue;
      }
      throw error;
    }
  }
};

const getAllLeads = async (filters: {
  status?: LeadStatus;
  searchTerm?: string;
  page?: number | string;
  limit?: number | string;
}) => {
  const { status, searchTerm } = filters;

  const where: any = {};

  if (status) {
    where.status = status;
  }

  if (searchTerm) {
    where.OR = [
      { name: { contains: searchTerm, mode: "insensitive" } },
      { phone: { contains: searchTerm, mode: "insensitive" } },
      { email: { contains: searchTerm, mode: "insensitive" } },
      { projectType: { contains: searchTerm, mode: "insensitive" } },
      { location: { contains: searchTerm, mode: "insensitive" } },
      { leadNumber: { contains: searchTerm, mode: "insensitive" } },
    ];
  }

  const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 20;
  const skip = (page - 1) * limit;

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.lead.count({ where }),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
    data: leads,
  };
};

const getLeadById = async (id: string) => {
  const lead = await prisma.lead.findFirst({
    where: {
      OR: [{ id }, { leadNumber: id }],
    },
  });

  if (!lead) {
    throw new AppError(httpStatus.NOT_FOUND, "Lead inquiry not found!");
  }

  return lead;
};

const updateLead = async (id: string, payload: ILeadUpdateInput) => {
  const existing = await prisma.lead.findFirst({
    where: {
      OR: [{ id }, { leadNumber: id }],
    },
  });

  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Lead inquiry not found!");
  }

  const updated = await prisma.lead.update({
    where: { id: existing.id },
    data: {
      ...payload,
    },
  });

  return updated;
};

const deleteLead = async (id: string) => {
  const existing = await prisma.lead.findFirst({
    where: {
      OR: [{ id }, { leadNumber: id }],
    },
  });

  if (!existing) {
    return { message: "Lead already removed or not found!" };
  }

  await prisma.lead.delete({
    where: { id: existing.id },
  });

  return { message: "Lead removed successfully!" };
};

export const leadService = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
};
