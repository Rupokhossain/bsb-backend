import httpStatus from "http-status";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";

const getAllSiteContents = async () => {
  const contents = await prisma.siteContent.findMany();
  // Transform to a clean key-value dictionary for easy frontend consumption
  const formatted: Record<string, any> = {};
  contents.forEach((item) => {
    formatted[item.section] = item.data;
  });

  return {
    sections: contents,
    dictionary: formatted,
  };
};

const getSiteContentBySection = async (section: string) => {
  const content = await prisma.siteContent.findUnique({
    where: { section },
  });

  if (!content) {
    throw new AppError(httpStatus.NOT_FOUND, `Content for section "${section}" not found!`);
  }

  return content;
};

const updateSiteContentBySection = async (section: string, data: any) => {
  const content = await prisma.siteContent.upsert({
    where: { section },
    update: {
      data,
    },
    create: {
      section,
      data,
    },
  });

  return content;
};

export const siteContentService = {
  getAllSiteContents,
  getSiteContentBySection,
  updateSiteContentBySection,
};
