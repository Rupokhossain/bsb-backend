import { z } from "zod";
import { ServiceCategory } from "../../../generated/client/enums";

const createServiceSchema = z.object({
  body: z.object({
    slug: z.string().optional(),
    title: z.string().min(1, "Title is required"),
    tagline: z.string().optional(),
    category: z.string().optional(),
    shortDesc: z.string().min(1, "Short description is required"),
    mainHeadline: z.string().optional(),
    introParagraph: z.string().optional(),
    subHeadline: z.string().optional(),
    subParagraph1: z.string().optional(),
    subParagraph2: z.string().optional(),
    image: z.string().min(1, "Image URL is required"),
    features: z.array(z.string()).optional(),
    projectIds: z.array(z.string()).optional(),
    isPublished: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

const updateServiceSchema = z.object({
  body: z.object({
    slug: z.string().optional(),
    title: z.string().optional(),
    tagline: z.string().optional(),
    category: z.string().optional(),
    shortDesc: z.string().optional(),
    mainHeadline: z.string().optional(),
    introParagraph: z.string().optional(),
    subHeadline: z.string().optional(),
    subParagraph1: z.string().optional(),
    subParagraph2: z.string().optional(),
    image: z.string().optional(),
    features: z.array(z.string()).optional(),
    projectIds: z.array(z.string()).optional(),
    isPublished: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

export const serviceValidation = {
  createServiceSchema,
  updateServiceSchema,
};
