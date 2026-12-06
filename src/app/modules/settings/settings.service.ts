import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";

const defaultSocialLinks = [
  { id: "1", platform: "Facebook", url: "https://www.facebook.com/nirmanbsbofficial" },
  { id: "2", platform: "LinkedIn", url: "https://www.linkedin.com/company/bangladesh-steel-builders" },
  { id: "3", platform: "YouTube", url: "https://www.youtube.com/@bangladeshsteelbuilders" },
  { id: "4", platform: "Instagram", url: "https://www.instagram.com/bangladeshsteelbuilders" },
  { id: "5", platform: "Twitter / X", url: "https://twitter.com/bangladeshsteel" },
  { id: "6", platform: "WhatsApp", url: "https://wa.me/8801711181860" },
];

const getCompanySettings = async () => {
  let settings = await prisma.companySettings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    settings = await prisma.companySettings.create({
      data: {
        id: "default",
        companyName: "Bangladesh Steel Builders Ltd. (BSB) / Nirman BSB",
        registrationNo: "C-109283/2009",
        tagline: "Engineering Excellence in Structural Steel, PEB & Rooftop Architecture",
        companyLogo: "/logo.png",
        hotline: "+880 1711-234567",
        whatsapp: "+880 1711-234567",
        supportPhone: "+880 1819-987654",
        email: "info@bangladeshsteelbuilders.com",
        dhakaOffice: "House #12, Road #04, Sector #03, Uttara, Dhaka-1230, Bangladesh.",
        factoryLocation: "BSB Steel Fabrication Yard, Savar Industrial Area, Dhaka.",
        founderName: "S.M. Anayet Hossain",
        founderTitle: "Founder & Managing Director",
        founderPhoto: "/sm-anayet-office.jpg",
        founderBio: "Structural engineer and visionary industrialist leading pre-engineered steel construction and rooftop architecture in Bangladesh for over 25+ years.",
        facebookUrl: "https://facebook.com",
        youtubeUrl: "https://youtube.com",
        linkedinUrl: "https://linkedin.com",
      },
    });
  }

  // Fetch dynamic social links from siteContent
  const socialContent = await prisma.siteContent.findUnique({
    where: { section: "social" },
  });

  let socialLinks = (socialContent?.data as any)?.socialLinks;
  if (!socialLinks || !Array.isArray(socialLinks) || socialLinks.length === 0) {
    socialLinks = defaultSocialLinks;
  }

  return {
    ...settings,
    socialLinks,
  };
};

const updateCompanySettings = async (payload: any) => {
  const {
    id,
    updatedAt,
    socialLinks,
    ...rest
  } = payload;

  // Whitelist only valid CompanySettings Prisma model columns
  const validColumns = [
    "companyName", "registrationNo", "tagline", "companyLogo",
    "hotline", "whatsapp", "supportPhone", "email",
    "dhakaOffice", "factoryLocation", "founderName", "founderTitle",
    "founderPhoto", "founderBio", "facebookUrl", "youtubeUrl", "linkedinUrl"
  ];

  const dbPayload: Record<string, any> = {};
  for (const key of validColumns) {
    if (rest[key] !== undefined) {
      dbPayload[key] = rest[key];
    }
  }

  // Handle adminProfile payload if sent together
  if (payload.adminProfile) {
    const { name, email, phone, avatar, newPassword, title } = payload.adminProfile;
    if (name) dbPayload.founderName = name.trim();
    if (title) dbPayload.founderTitle = title.trim();
    if (avatar) dbPayload.founderPhoto = avatar;

    try {
      const adminUser = await prisma.user.findFirst({
        where: { role: { in: ["SUPER_ADMIN", "ADMIN"] } },
      });

      if (adminUser) {
        const userUpdate: Record<string, any> = {};
        if (name) userUpdate.name = name.trim();
        if (email) userUpdate.email = email.trim().toLowerCase();
        if (phone !== undefined) userUpdate.phone = phone.trim();
        if (avatar !== undefined) userUpdate.avatar = avatar;
        if (newPassword && newPassword.trim().length >= 6) {
          userUpdate.passwordHash = await bcrypt.hash(newPassword.trim(), 12);
        }
        await prisma.user.update({
          where: { id: adminUser.id },
          data: userUpdate,
        });
      }
    } catch (e) {
      console.warn("Could not sync user in settings update:", e);
    }
  }

  const settings = await prisma.companySettings.upsert({
    where: { id: "default" },
    update: dbPayload,
    create: {
      id: "default",
      companyName: "Bangladesh Steel Builders Ltd. (BSB) / Nirman BSB",
      registrationNo: "C-109283/2009",
      tagline: "Engineering Excellence in Structural Steel, PEB & Rooftop Architecture",
      companyLogo: "/logo.png",
      hotline: "+880 1711-234567",
      whatsapp: "+880 1711-234567",
      supportPhone: "+880 1819-987654",
      email: "info@bangladeshsteelbuilders.com",
      dhakaOffice: "House #12, Road #04, Sector #03, Uttara, Dhaka-1230, Bangladesh.",
      factoryLocation: "BSB Steel Fabrication Yard, Savar Industrial Area, Dhaka.",
      founderName: "S.M. Anayet Hossain",
      founderTitle: "Founder & Managing Director",
      founderPhoto: "/sm-anayet-office.jpg",
      founderBio: "Structural engineer and visionary industrialist leading pre-engineered steel construction and rooftop architecture in Bangladesh for over 25+ years.",
      facebookUrl: "https://facebook.com",
      youtubeUrl: "https://youtube.com",
      linkedinUrl: "https://linkedin.com",
      ...dbPayload,
    } as any,
  });

  if (socialLinks !== undefined) {
    await prisma.siteContent.upsert({
      where: { section: "social" },
      update: { data: { socialLinks } },
      create: { section: "social", data: { socialLinks } },
    });
  }

  const socialContent = await prisma.siteContent.findUnique({
    where: { section: "social" },
  });

  return {
    ...settings,
    socialLinks: (socialContent?.data as any)?.socialLinks || socialLinks || [],
  };
};

export const settingsService = {
  getCompanySettings,
  updateCompanySettings,
};
