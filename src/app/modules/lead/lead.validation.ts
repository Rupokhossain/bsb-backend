import { z } from "zod";
import { LeadStatus } from "../../../generated/client/enums";

const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(6, "Valid phone number is required"),
    email: z.string().email("Invalid email").optional().or(z.literal("")),
    projectType: z.string().optional(),
    location: z.string().optional(),
    budget: z.string().optional(),
    message: z.string().optional(),
  }),
});

const updateLeadSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email("Invalid email").optional().or(z.literal("")),
    projectType: z.string().optional(),
    location: z.string().optional(),
    budget: z.string().optional(),
    message: z.string().optional(),
    status: z
      .enum([
        LeadStatus.NEW,
        LeadStatus.IN_DISCUSSION,
        LeadStatus.QUOTATION_SENT,
        LeadStatus.WON,
        LeadStatus.ARCHIVED,
      ])
      .optional(),
    internalNotes: z.string().optional(),
  }),
});

export const leadValidation = {
  createLeadSchema,
  updateLeadSchema,
};
