import { prisma } from "../../lib/prisma";
import { LeadStatus } from "../../../generated/client/enums";

const getDashboardStats = async () => {
  const [
    totalProjects,
    totalServices,
    totalLeads,
    newLeadsCount,
    wonLeadsCount,
    inDiscussionCount,
    quotationSentCount,
    recentLeads,
    recentProjects,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.lead.count(),
    prisma.lead.count({ where: { status: LeadStatus.NEW } }),
    prisma.lead.count({ where: { status: LeadStatus.WON } }),
    prisma.lead.count({ where: { status: LeadStatus.IN_DISCUSSION } }),
    prisma.lead.count({ where: { status: LeadStatus.QUOTATION_SENT } }),
    prisma.lead.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
    }),
    prisma.project.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return {
    metrics: {
      totalProjects,
      totalServices,
      totalLeads,
      newLeads: newLeadsCount,
      wonLeads: wonLeadsCount,
      inDiscussionLeads: inDiscussionCount,
      quotationSentLeads: quotationSentCount,
    },
    leadsByStatus: {
      NEW: newLeadsCount,
      IN_DISCUSSION: inDiscussionCount,
      QUOTATION_SENT: quotationSentCount,
      WON: wonLeadsCount,
      ARCHIVED: totalLeads - (newLeadsCount + inDiscussionCount + quotationSentCount + wonLeadsCount),
    },
    recentLeads,
    recentProjects,
  };
};

export const dashboardService = {
  getDashboardStats,
};
