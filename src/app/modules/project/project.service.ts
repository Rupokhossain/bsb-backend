import httpStatus from "http-status";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { IProjectCreateInput, IProjectUpdateInput } from "./project.interface";

const generateSlug = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const getAllProjects = async (filters: {
  category?: string;
  isFeatured?: boolean | string;
  isPublished?: boolean | string;
  searchTerm?: string;
  page?: number | string;
  limit?: number | string;
}) => {
  const { category, isFeatured, isPublished, searchTerm } = filters;

  const where: any = {};

  if (category) {
    where.category = { contains: category, mode: "insensitive" };
  }

  if (isFeatured !== undefined) {
    where.isFeatured = typeof isFeatured === "string" ? isFeatured === "true" : isFeatured;
  }

  if (isPublished !== undefined) {
    where.isPublished = typeof isPublished === "string" ? isPublished === "true" : isPublished;
  }

  if (searchTerm) {
    where.OR = [
      { title: { contains: searchTerm, mode: "insensitive" } },
      { location: { contains: searchTerm, mode: "insensitive" } },
      { category: { contains: searchTerm, mode: "insensitive" } },
      { client: { contains: searchTerm, mode: "insensitive" } },
    ];
  }

  const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 50;
  const skip = (page - 1) * limit;

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.project.count({ where }),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
    data: projects,
  };
};

const getProjectById = async (idOrSlug: string) => {
  const project = await prisma.project.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
    },
  });

  if (!project) {
    throw new AppError(httpStatus.NOT_FOUND, "Project not found!");
  }

  return project;
};

const createProject = async (payload: IProjectCreateInput) => {
  const slug = payload.slug || generateSlug(payload.title);

  if (slug) {
    const existing = await prisma.project.findUnique({
      where: { slug },
    });
    if (existing) {
      throw new AppError(httpStatus.CONFLICT, `Project with slug "${slug}" already exists!`);
    }
  }

  const project = await prisma.project.create({
    data: {
      slug,
      title: payload.title,
      category: payload.category,
      location: payload.location,
      image: payload.image,
      gallery: payload.gallery || [],
      year: payload.year || new Date().getFullYear().toString(),
      client: payload.client,
      area: payload.area,
      isFeatured: payload.isFeatured ?? false,
      isPublished: payload.isPublished ?? true,
      order: payload.order ?? 0,
    },
  });

  return project;
};

const updateProject = async (id: string, payload: IProjectUpdateInput) => {
  const existing = await prisma.project.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Project not found!");
  }

  if (payload.slug && payload.slug !== existing.slug) {
    const slugConflict = await prisma.project.findUnique({
      where: { slug: payload.slug },
    });
    if (slugConflict) {
      throw new AppError(httpStatus.CONFLICT, `Slug "${payload.slug}" is already in use!`);
    }
  }

  const updated = await prisma.project.update({
    where: { id: existing.id },
    data: {
      ...payload,
    },
  });

  return updated;
};

const deleteProject = async (id: string) => {
  const existing = await prisma.project.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!existing) {
    return { message: "Project already removed or not found!" };
  }

  await prisma.project.delete({
    where: { id: existing.id },
  });

  return { message: "Project deleted successfully!" };
};

export const projectService = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
