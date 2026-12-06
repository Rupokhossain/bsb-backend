import httpStatus from "http-status";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { ServiceCategory } from "../../../generated/client/enums";
import { IServiceCreateInput, IServiceUpdateInput } from "./service.interface";

const generateSlug = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const getAllServices = async (filters: {
  category?: ServiceCategory;
  isPublished?: boolean | string;
  searchTerm?: string;
}) => {
  const { category, isPublished, searchTerm } = filters;

  const where: any = {};

  if (category) {
    where.category = category;
  }

  if (isPublished !== undefined) {
    where.isPublished = typeof isPublished === "string" ? isPublished === "true" : isPublished;
  }

  if (searchTerm) {
    where.OR = [
      { title: { contains: searchTerm, mode: "insensitive" } },
      { tagline: { contains: searchTerm, mode: "insensitive" } },
      { shortDesc: { contains: searchTerm, mode: "insensitive" } },
    ];
  }

  const services = await prisma.service.findMany({
    where,
    orderBy: { order: "asc" },
  });

  return services.map((s) => ({
    ...s,
    category: s.customCategory || s.category,
  }));
};

const getServiceBySlug = async (slug: string) => {
  const service = await prisma.service.findUnique({
    where: { slug },
  });

  if (!service) {
    throw new AppError(httpStatus.NOT_FOUND, "Service not found!");
  }

  return {
    ...service,
    category: service.customCategory || service.category,
  };
};

const getServiceById = async (id: string) => {
  const service = await prisma.service.findUnique({
    where: { id },
  });

  if (!service) {
    throw new AppError(httpStatus.NOT_FOUND, "Service not found!");
  }

  return {
    ...service,
    category: service.customCategory || service.category,
  };
};

const createService = async (payload: IServiceCreateInput) => {
  const slug = payload.slug || generateSlug(payload.title);

  const existing = await prisma.service.findUnique({
    where: { slug },
  });

  if (existing) {
    throw new AppError(httpStatus.CONFLICT, `Service with slug "${slug}" already exists!`);
  }

  const validCategories = [ServiceCategory.DUPLEX, ServiceCategory.ROOFTOP, ServiceCategory.PEB];
  const isStandard = validCategories.includes(payload.category as any);
  const assignedCategory = isStandard
    ? (payload.category as ServiceCategory)
    : ServiceCategory.DUPLEX;
  const customCategory = payload.customCategory || (!isStandard && payload.category ? String(payload.category) : null);

  const service = await prisma.service.create({
    data: {
      slug,
      title: payload.title,
      tagline: payload.tagline || payload.title || "Precision Structural Steel Engineering",
      category: assignedCategory,
      customCategory: customCategory,
      shortDesc: payload.shortDesc,
      mainHeadline: payload.mainHeadline || payload.title,
      introParagraph: payload.introParagraph || payload.shortDesc,
      subHeadline: payload.subHeadline,
      subParagraph1: payload.subParagraph1,
      subParagraph2: payload.subParagraph2,
      image: payload.image,
      features: payload.features || [],
      projectIds: payload.projectIds || [],
      isPublished: payload.isPublished ?? true,
      order: payload.order ?? 0,
    },
  });

  return {
    ...service,
    category: service.customCategory || service.category,
  };
};

const updateService = async (id: string, payload: IServiceUpdateInput) => {
  const existing = await prisma.service.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Service not found!");
  }

  if (payload.slug && payload.slug !== existing.slug) {
    const slugConflict = await prisma.service.findUnique({
      where: { slug: payload.slug },
    });
    if (slugConflict) {
      throw new AppError(httpStatus.CONFLICT, `Slug "${payload.slug}" is already in use!`);
    }
  }

  const validCategories = [ServiceCategory.DUPLEX, ServiceCategory.ROOFTOP, ServiceCategory.PEB];
  const updateData: any = { ...payload };
  if (payload.category) {
    const isStandard = validCategories.includes(payload.category as any);
    if (isStandard) {
      updateData.category = payload.category as ServiceCategory;
      updateData.customCategory = null;
    } else {
      updateData.category = ServiceCategory.DUPLEX;
      updateData.customCategory = String(payload.category);
    }
  }

  const updated = await prisma.service.update({
    where: { id: existing.id },
    data: updateData,
  });

  return {
    ...updated,
    category: updated.customCategory || updated.category,
  };
};

const deleteService = async (id: string) => {
  const existing = await prisma.service.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!existing) {
    return { message: "Service already removed or not found!" };
  }

  await prisma.service.delete({
    where: { id: existing.id },
  });

  return { message: "Service deleted successfully!" };
};

export const serviceService = {
  getAllServices,
  getServiceBySlug,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
