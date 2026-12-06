import { z } from "zod";

const createProjectSchema = z.object({
  body: z.object({
    slug: z.string().optional(),
    title: z.string().min(1, "Title is required"),
    category: z.string().min(1, "Category is required"),
    location: z.string().min(1, "Location is required"),
    image: z.string().min(1, "Image URL is required"),
    gallery: z.array(z.string()).optional(),
    year: z.string().optional(),
    client: z.string().optional(),
    area: z.string().optional(),
    isFeatured: z.boolean().optional(),
    isPublished: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

const updateProjectSchema = z.object({
  body: z.object({
    slug: z.string().optional(),
    title: z.string().optional(),
    category: z.string().optional(),
    location: z.string().optional(),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    year: z.string().optional(),
    client: z.string().optional(),
    area: z.string().optional(),
    isFeatured: z.boolean().optional(),
    isPublished: z.boolean().optional(),
    order: z.number().optional(),
  }),
});

export const projectValidation = {
  createProjectSchema,
  updateProjectSchema,
};
