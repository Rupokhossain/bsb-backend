import bcrypt from "bcryptjs";
import { prisma } from "../src/app/lib/prisma.js";

async function main() {
  console.log("🌱 Starting Nirman BSB Database Seed...");

  // 1. Seed Super Admin
  const adminPassword = await bcrypt.hash("bsb2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@nirmanbsb.com" },
    update: {
      passwordHash: adminPassword,
      role: "SUPER_ADMIN",
      status: "ACTIVE",
    },
    create: {
      name: "Engr. S.M. Anayet Hossain",
      email: "admin@nirmanbsb.com",
      passwordHash: adminPassword,
      phone: "+880 1711-234567",
      role: "SUPER_ADMIN",
      status: "ACTIVE",
      avatar: "/sm-anayet-office.jpg",
    },
  });
  console.log(`✅ Admin user seeded: ${admin.email}`);

  // 2. Seed Services (9 active wings)
  const services = [
    {
      slug: "structure-duplex-building",
      title: "Structure Duplex Building",
      tagline: "Earthquake-resilient steel frame duplex houses, neoclassical luxury villas, and fast-track turnkey residences.",
      category: "DUPLEX",
      shortDesc: "Turnkey luxury steel structure duplex homes and multi-level modern villas. 50% faster construction, column-free interior flexibility, and superior seismic safety.",
      image: "/d1.jpg",
      mainHeadline: "Modern Steel Frame Duplex Buildings Engineered for Luxury, Speed & Safety",
      introParagraph: "Nirman BSB pioneers modern residential steel duplex construction across Bangladesh. By replacing heavy, slow concrete columns with certified high-tensile structural steel frames, we build architecturally breathtaking duplex villas in half the time of traditional RCC construction.",
      subHeadline: "Column-Free Architectural Freedom & Maximum Earthquake Resilience",
      subParagraph1: "Our steel frame duplex engineering allows wide, expansive living and dining areas without bulky supporting pillars. Every joint is precision-bolted and seismically tested according to the latest BNBC standards.",
      subParagraph2: "We integrate premium insulated sandwich wall panels, classical front pillars, cantilever steel staircases, panoramic glass facades, and anti-corrosive finishes.",
      features: [
        "Custom 3D BIM Architectural Duplex Plans",
        "Earthquake & High-Seismic Resistant Steel Frame",
        "50% Faster Construction Timeline than RCC",
        "Expansive Column-Free Living & Lounge Spaces",
        "Neoclassical Pillars & Front Car Porch Design",
        "Acoustic & Thermal Insulated Sandwich Panels",
        "Modern Cantilever Balconies & Glass Railings",
        "Turnkey Design, Fabrication & Site Erection",
      ],
      order: 1,
    },
    {
      slug: "luxury-duplex-pool-villa",
      title: "Luxury Duplex Pool Villa",
      tagline: "Bespoke steel frame duplex villas with private swimming pools, composite sun decks, and luxury resort living.",
      category: "DUPLEX",
      shortDesc: "Turnkey luxury steel structure duplex pool villas, cantilever sun decks, outdoor lounge pavilions, and resort-style living spaces built with certified steel durability.",
      image: "/d2.webp",
      mainHeadline: "Resort-Style Modern Duplex Pool Villas Built with Precision Structural Steel",
      introParagraph: "Nirman BSB designs and constructs bespoke steel frame duplex villas featuring private swimming pools, cantilever lounge decks, and expansive outdoor entertainment pavilions.",
      subHeadline: "Private Aquatic Sanctuary & Architectural Steel Pavilion Engineering",
      subParagraph1: "Our duplex pool villas integrate deep-ground moisture proofing, automated swimming pool filtration, and cantilevered steel canopy decks that extend seamlessly over the water with zero structural sagging.",
      subParagraph2: "Every structural frame is fabricated from high-strength galvanized steel, ensuring lifetime resistance against moisture, humidity, termites, and seismic vibration.",
      features: [
        "Custom Steel Frame Duplex Villa Architecture",
        "Integrated Private Swimming Pool Engineering",
        "Cantilever Sun Decks & Panoramic Lounges",
        "Floor-to-Ceiling Thermal Glass Wall Facades",
        "Earthquake-Resilient Steel Framing (BNBC)",
        "Waterproof Pool Deck Drainage & Recirculation",
        "Concealed LED Sconce & Underwater Illumination",
        "Turnkey Architectural & Structural Handover",
      ],
      order: 2,
    },
    {
      slug: "duplex-multistorey-construction",
      title: "Duplex & Multi-Storey Residential Construction",
      tagline: "Architectural design, 3D elevation modeling, and turnkey steel structure construction for multi-level homes.",
      category: "DUPLEX",
      shortDesc: "Turnkey architectural planning, 3D elevations, and structural steel construction for modern duplex houses, 4-storey residential apartments, and multi-family buildings.",
      image: "/d3.jpg",
      mainHeadline: "Modern Duplex Homes & Multi-Storey Residential Buildings Engineered to Perfection",
      introParagraph: "From luxury private duplex houses to modern 4-storey residential apartment buildings, Nirman BSB provides complete architectural planning, 3D exterior visualization, and certified structural steel construction.",
      subHeadline: "Turnkey Design-to-Handover for Multi-Storey Living",
      subParagraph1: "We take care of the entire development process: architectural drafting, municipal structural approvals, 3D photorealistic elevations, soil testing, foundation piling, steel frame erection, and premium finishing.",
      subParagraph2: "Our steel-framed multi-storey structures offer superior earthquake safety, column-free interior floor plans, and flexible apartment divisions tailored to your family's needs.",
      features: [
        "Custom Duplex & Multi-Storey House Plans",
        "Photorealistic 3D Exterior Elevation Modeling",
        "Earthquake & Wind-Resistant Structural Steel",
        "Space-Optimized Multi-Unit Floor Layouts",
        "Modern Cantilever Balconies & Glass Railings",
        "Complete Municipal & RAJUK Approval Drawings",
        "Turnkey Civil, Steel & Finishing Handover",
        "Concealed Utility Ducts & Sound Insulation",
      ],
      order: 3,
    },
    {
      slug: "rooftop-structures-sheds",
      title: "Rooftop Structure & Sheds",
      tagline: "High-tensile lightweight roof frameworks, weather-sealed sheds, and architectural trusses.",
      category: "ROOFTOP",
      shortDesc: "Turnkey rooftop steel shed fabrication, cantilever trusses, heat-reflective corrugated roofing, and weatherproofing for residential and industrial roofs.",
      image: "/roof-1.jpg",
      mainHeadline: "Engineered Rooftop Steel Structures Designed for Maximum Safety and Space Utilization",
      introParagraph: "Transform underutilized building rooftops into functional, cyclone-resistant, and high-value covered spaces. We specialize in lightweight, high-tensile steel rooftop structures engineered to distribute weight safely across existing slabs.",
      subHeadline: "Certified Structural Load Calculation & Cyclone Wind Resistance",
      subParagraph1: "Every rooftop installation is preceded by a structural load audit of the host building. We engineer custom truss frameworks using certified galvanized steel, anti-leak flashings, and thermal insulation.",
      subParagraph2: "From residential rooftop rain sheds and clothes-drying canopies to commercial factory warehouse rooftop extensions, our crews execute fast, zero-disturbance erection.",
      features: [
        "Custom Rooftop Steel Shed Fabrication",
        "Lightweight High-Tensile Steel Trusses",
        "Curved & Gable Rooftop Roofing Systems",
        "Waterproof Flashings & Rust-Resistant Gutters",
        "Wind-Load Certified Structural Fasteners",
        "Heat-Insulated Sandwich Roofing Panels",
        "Factory & Commercial Roof Extensions",
        "Electrostatic Anti-Corrosion Paint & Coating",
      ],
      order: 4,
    },
    {
      slug: "steel-roof-shed-truss",
      title: "1st & 2nd Floor Rooftop Steel Sheds & Truss Erection",
      tagline: "Certified high-tensile steel trusses, rooftop weather sheds, and cyclone-resistant roof frameworks for 1st & 2nd floor buildings.",
      category: "ROOFTOP",
      shortDesc: "Turnkey steel structure rooftop sheds for 1st floor, 2nd floor, and multi-storey buildings. 100% leak-proof, zero foundation overload, and superior monsoon protection.",
      image: "/st3.png",
      mainHeadline: "Precision Rooftop Steel Truss Fabrication & Erection for 1st Floor & 2nd Floor Buildings",
      introParagraph: "Whether installing a weather-protective shed on a 1st floor residence or adding a cyclone-proof truss framework on a 2nd floor roof, Bangladesh Steel Builders Ltd. provides certified structural erection.",
      subHeadline: "High-Tensile Truss Engineering & 100% Leak-Proof Monsoon Protection",
      subParagraph1: "Every truss framework is engineered using computer-modeled load analysis to resist extreme cyclone winds while eliminating vertical pressure on existing concrete foundations.",
      subParagraph2: "From residential clothes-drying and garden sheds to industrial factory roof restorations, our crews install heavy-gauge purlins and heat-reflective sheets.",
      features: [
        "1st & 2nd Floor Custom Rooftop Steel Truss Fabrication",
        "Precision On-Site Erection with Zero Structural Cracks",
        "Lightweight Engineering with Zero Foundation Overload",
        "100% Monsoon Leak-Proof Gutter & Flashing Systems",
        "Heat-Reflective Corrugated & Sandwich Roof Panels",
        "High Wind & Cyclone Load Certified Anchor Fasteners",
        "Electrostatic Anti-Rust Primer & Protective Paint",
        "Rapid 7 to 14 Days Erection & Turnkey Handover",
      ],
      order: 5,
    },
    {
      slug: "rooftop-restaurants-lounges",
      title: "Rooftop Restaurant & Sky Lounges",
      tagline: "Panoramic glass pavilions, luxury open-air dining decks, and commercial hospitality structures.",
      category: "ROOFTOP",
      shortDesc: "Specialized structural steel frameworks for high-end rooftop restaurants, cafes, acoustic enclosures, panoramic glass pavilions, and open-air decks.",
      image: "/roof.jpg",
      mainHeadline: "Bespoke Rooftop Hospitality Structures Engineered for Luxury & Ambiance",
      introParagraph: "Rooftop dining and hospitality venues require specialized engineering that balances dramatic aesthetics with heavy commercial kitchen loads, fire safety regulations, and weather resilience.",
      subHeadline: "Integrated Glass Enclosures, Floating Decks & Acoustic Dampening",
      subParagraph1: "We fabricate elegant column-free steel pavilions with floor-to-ceiling double-glazed thermal break glass walls, offering breathtaking skyline vistas while protecting patrons from extreme weather.",
      subParagraph2: "Our engineers integrate dedicated grease trap supports, reinforced kitchen equipment slabs, acoustic vibration isolation, and ambient concealed lighting channels.",
      features: [
        "Architectural Glass & Steel Pavilions",
        "High-Load Commercial Kitchen Foundations",
        "Acoustic & Vibration Isolated Floor Slabs",
        "Panoramic Skyline Glass Facade Systems",
        "Custom Steel Mezzanines & Dining Decks",
        "Integrated Rain Drainage & Wind Deflectors",
        "Fire-Retardant Structural Protective Coating",
        "BNBC Commercial Compliance & Fast Permitting",
      ],
      order: 6,
    },
    {
      slug: "rooftop-garden-pergola",
      title: "Rooftop Garden, Pergola & Sky Terraces",
      tagline: "Motorized bioclimatic pergolas, luxury sky terrace framing, and green roof infrastructure.",
      category: "ROOFTOP",
      shortDesc: "Modern outdoor living structures, motorized bioclimatic aluminum/steel pergolas, water features, lightweight planters, and luxury sky gardens.",
      image: "/service-7.jpg",
      mainHeadline: "Luxury Rooftop Living & Biophilic Sky Sanctuaries Engineered to Last",
      introParagraph: "Elevate your lifestyle with architecturally stunning rooftop gardens and modern pergolas. We combine high-strength steel and powder-coated aluminum framing with lightweight engineered substrate planting.",
      subHeadline: "Bioclimatic Louvers, Weatherproof Pergolas & Dual Waterproofing",
      subParagraph1: "Our motorized louvered pergolas feature automated weather sensors that close during rainfall and adjust angle for optimal sun shading, providing comfortable outdoor living in all seasons.",
      subParagraph2: "We incorporate multi-layer root barriers, drainage membranes, concealed drip irrigation framing, and ambient LED fixtures to create a lush green oasis that safeguards the building.",
      features: [
        "Motorized Louvered Pergolas & Canopies",
        "Multi-Tiered Rooftop Deck Framing",
        "Lightweight Hydroponic Planter Boxes",
        "UV-Protected Tensile Fabric Structures",
        "Dual-Membrane Elastomeric Waterproofing",
        "Concealed LED Sconce & Mood Illumination",
        "All-Weather Powder-Coated Metal Finishes",
        "Wind-Resistant Glass Balustrades & Railings",
      ],
      order: 7,
    },
    {
      slug: "peb-steel-buildings-warehouses",
      title: "Pre-Engineered Steel Buildings (PEB) & Warehouses",
      tagline: "Custom design, precision factory fabrication, and certified heavy industrial steel building & warehouse erection.",
      category: "PEB",
      shortDesc: "Turnkey pre-engineered steel buildings (PEB), industrial factory sheds, large-span warehouses, and heavy-duty structural steel frameworks.",
      image: "/st1.png",
      mainHeadline: "High-Precision Pre-Engineered Steel Buildings & Industrial Warehouses Built to Last",
      introParagraph: "Bangladesh Steel Builders Ltd. delivers certified turnkey Pre-Engineered Steel Buildings (PEB) and industrial warehouses across Bangladesh.",
      subHeadline: "Long-Span Column-Free Interior Space & Maximum Cyclone Resilience",
      subParagraph1: "Our pre-engineered steel structures utilize certified high-tensile steel frames designed to withstand severe cyclone winds and seismic loads in strict compliance with BNBC and AISC standards.",
      subParagraph2: "Equipped with insulated sandwich wall panels, weather-tight roofing sheets, anti-corrosive epoxy primer, and heavy vehicle loading canopies.",
      features: [
        "Custom Pre-Engineered Building (PEB) Design",
        "Large-Span Column-Free Industrial Warehouses",
        "Heavy Industrial Factory Shed Fabrication",
        "High-Tensile BNBC Certified Structural Steel",
        "Thermal & Acoustic Insulated Sandwich Panels",
        "Anti-Rust Epoxy Primer & Weather Coating",
        "Heavy Vehicle Loading Bays & Canopies",
        "Turnkey Design, Fabrication & Rapid Erection",
      ],
      order: 8,
    },
    {
      slug: "multistorey-peb-building",
      title: "2-Storey Commercial & Multi-Level Steel Buildings",
      tagline: "Modern 2-storey pre-engineered steel buildings, corporate factory offices, and multi-level industrial complexes.",
      category: "PEB",
      shortDesc: "Turnkey 1st & 2nd floor pre-engineered steel buildings combining ground-level production or storage with upper-level corporate offices and executive suites.",
      image: "/st2.png",
      mainHeadline: "Engineered 2-Storey Pre-Engineered Buildings Combining Industrial Power & Corporate Elegance",
      introParagraph: "Why build separate offices and production sheds when you can integrate both into a sleek multi-level steel building? Nirman BSB specializes in 2-storey commercial steel buildings.",
      subHeadline: "Multi-Storey Steel Framing with Composite Metal Deck Slabs",
      subParagraph1: "By combining rigid steel columns with high-strength composite metal deck flooring, our multi-level buildings deliver whisper-quiet office environments with zero structural vibration from lower production levels.",
      subParagraph2: "Featuring contemporary insulated exterior panels, large thermal-break glass windows, and grand entry portals, each 2-storey building delivers corporate prestige with 50% faster construction.",
      features: [
        "Integrated 1st Floor & 2nd Floor Structural Steel Layouts",
        "Ground-Floor Production & Upper-Floor Corporate Offices",
        "High-Strength Composite Metal Deck Intermediate Slabs",
        "Thermally Efficient Sandwich Panels & Aluminum Windows",
        "BNBC Earthquake & High-Velocity Wind Resistant Frame",
        "Expansive Column-Free Interior Floor Configuration",
        "Low-Maintenance Fire-Retardant Structural Finish",
        "50% Faster Construction Timeline than RCC Buildings",
      ],
      order: 9,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: { ...s, category: s.category as any },
      create: { ...s, category: s.category as any },
    });
  }
  console.log(`✅ ${services.length} Services seeded.`);

  // 3. Seed Completed Projects (12 projects)
  const projects = [
    {
      slug: "bespoke-steel-duplex-villa",
      title: "Bespoke Classical Steel Duplex Villa",
      location: "Dhanmondi, Dhaka.",
      image: "/luxury-steel-duplex-villa.jpg",
      category: "Duplex Villa",
      year: "2024",
      order: 1,
    },
    {
      slug: "luxury-steel-pool-villa",
      title: "Luxury Steel Duplex Pool Villa",
      location: "Gulshan-2, Dhaka.",
      image: "/service-3.jpg",
      category: "Duplex Pool Villa",
      year: "2024",
      order: 2,
    },
    {
      slug: "pohs-convention-hall",
      title: "POHS Convention Hall & Event Center",
      location: "Mirpur DOHS, Dhaka.",
      image: "/pohs-convention-hall1.webp",
      category: "Convention Hall",
      year: "2023",
      order: 3,
    },
    {
      slug: "modern-multistorey-complex",
      title: "Modern 4-Storey Duplex & Residential Complex",
      location: "Uttara Sector 7, Dhaka.",
      image: "/modern-multistorey-building.jpg",
      category: "Duplex & Multi-Storey",
      year: "2024",
      order: 4,
    },
    {
      slug: "modern-peb-logistics-facility",
      title: "Modern Industrial PEB Logistics Facility",
      location: "Gazipur, Dhaka.",
      image: "/industrial-peb-warehouse.jpg",
      category: "Industrial PEB",
      year: "2023",
      order: 5,
    },
    {
      slug: "skyline-rooftop-lounge",
      title: "Skyline Rooftop Restaurant & Steel Lounge",
      location: "Gulshan-2, Dhaka.",
      image: "/restaurant-design-rooftop.webp",
      category: "Rooftop Restaurant",
      year: "2024",
      order: 6,
    },
    {
      slug: "jmi-shankur-auto-tank",
      title: "JMI Shankur Auto Tank Limited.",
      location: "Chattogram.",
      image: "/Steel-Building-Projects.jpg",
      category: "Industrial Steel",
      year: "2022",
      order: 7,
    },
    {
      slug: "bioclimatic-rooftop-pergola",
      title: "Bioclimatic Rooftop Pergola & Steel Shed",
      location: "Banani, Dhaka.",
      image: "/p3.jpg",
      category: "Rooftop Structure",
      year: "2024",
      order: 8,
    },
    {
      slug: "akij-biri-factory",
      title: "Akij Biri Factory Ltd.",
      location: "Rangpur.",
      image: "/Steel-Building-Projects-2.jpg",
      category: "Factory Shed",
      year: "2022",
      order: 9,
    },
    {
      slug: "curved-roof-steel-shed",
      title: "Curved-Roof Industrial Steel Shed Structure",
      location: "Savar EPZ, Dhaka.",
      image: "/curved-roof-steel-shed.jpg",
      category: "Steel Structure",
      year: "2023",
      order: 10,
    },
    {
      slug: "maysha-spining-mill",
      title: "MAYSHA SPINING MILL",
      location: "Gazipur.",
      image: "/Steel-Building-Projects-4.jpg",
      category: "Spinning Mill",
      year: "2023",
      order: 11,
    },
    {
      slug: "rooftop-sanctuary-structure",
      title: "Multi-Tiered Rooftop Steel Sanctuary & Shed",
      location: "Baridhara DOHS, Dhaka.",
      image: "/p-7.jpg",
      category: "Rooftop Garden",
      year: "2024",
      order: 12,
    },
  ];

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✅ ${projects.length} Projects seeded.`);

  // 4. Seed Leads (5 initial CRM records)
  const leads = [
    {
      leadNumber: "LEAD-1042",
      name: "Tariqul Islam",
      phone: "+880 1711-234567",
      email: "tariqul.islam@gmail.com",
      projectType: "Steel Structure Duplex Villa",
      location: "Gulshan-2, Dhaka",
      budget: "৳ 1.2 - 1.5 Crore",
      message: "Looking for an earthquake-resilient 3,500 sq.ft duplex villa on 5 katha land. Need 3D elevations and turnkey quotation.",
      status: "NEW",
    },
    {
      leadNumber: "LEAD-1041",
      name: "Al-Amin Spinning Mills (Director)",
      phone: "+880 1819-987654",
      email: "procurement@alaminspinning.com",
      projectType: "Industrial PEB Warehouse",
      location: "Gazipur Industrial Belt",
      budget: "৳ 2.8 - 3.2 Crore",
      message: "Need 18,000 sq.ft clear-span PEB factory shed with overhead crane runway girders. Soil test completed.",
      status: "IN_DISCUSSION",
    },
    {
      leadNumber: "LEAD-1040",
      name: "Dr. Rafiqul Hasan",
      phone: "+880 1912-345678",
      email: "dr.rafiq@yahoo.com",
      projectType: "Rooftop Bioclimatic Pergola & Garden",
      location: "Banani, Dhaka",
      budget: "৳ 18 - 25 Lakh",
      message: "Want motorized louvered pergola with waterproof drainage and tempered glass railings on 6th-floor roof.",
      status: "QUOTATION_SENT",
    },
    {
      leadNumber: "LEAD-1039",
      name: "Shahrier Chowdhury",
      phone: "+880 1611-889900",
      email: "shahrier.chowdhury@outlook.com",
      projectType: "2-Storey Commercial Steel Building",
      location: "Uttara Sector 11",
      budget: "৳ 85 Lakh",
      message: "Commercial display showroom on ground floor and offices on 1st/2nd floor with insulated sandwich panels.",
      status: "NEW",
    },
    {
      leadNumber: "LEAD-1038",
      name: "Bashundhara Residence Owner",
      phone: "+880 1722-334455",
      email: "bashundhara.owner@gmail.com",
      projectType: "1st & 2nd Floor Rooftop Shed",
      location: "Block I, Bashundhara R/A",
      budget: "৳ 14 Lakh",
      message: "Need a durable steel truss shed over our 2-storey house roof to stop heavy rain leaks and heat.",
      status: "WON",
    },
  ];

  for (const l of leads) {
    await prisma.lead.upsert({
      where: { leadNumber: l.leadNumber },
      update: { ...l, status: l.status as any },
      create: { ...l, status: l.status as any },
    });
  }
  console.log(`✅ ${leads.length} Leads seeded.`);

  // 5. Seed Site Content Sections
  const sections = [
    {
      section: "hero",
      data: {
        heroBadge: "PRECISION STRUCTURAL STEEL & ARCHITECTURE",
        heroHeadline1: "ENGINEERED FOR STRENGTH,",
        heroHeadline2: "CRAFTED FOR ELEGANCE.",
        heroSubtitle: "Turnkey structural steel duplex villas, modern rooftop architecture, and industrial pre-engineered buildings across Bangladesh.",
        heroPrimaryCtaText: "Explore Services",
        heroSecondaryCtaText: "Book a Consult",
        heroImageUrl: "/Sunset Concrete Construction Skyline.png",
      },
    },
    {
      section: "about",
      data: {
        aboutEyebrow: "ABOUT BANGLADESH STEEL BUILDERS",
        aboutHeadline: "Pioneering Modern Steel Architecture Since 2009",
        founderName: "S.M. Anayet Hossain",
        founderTitle: "Founder & Managing Director",
        founderQuote: "We replace heavy, slow concrete with precision-engineered structural steel, building homes and factory structures that last generations.",
        stat1Number: "15+",
        stat1Label: "Years of Engineering Excellence",
        stat2Number: "500+",
        stat2Label: "Completed Structures across Bangladesh",
        stat3Number: "150,000",
        stat3Label: "sq.ft Modern Fabrication Yard",
        aboutImageUrl: "/sm-anayet-office.jpg",
      },
    },
    {
      section: "process",
      data: {
        processBadge: "OUR PROCESS",
        processHeadline: "How We Work",
        processSubtitle: "From first consultation to handover day, the process is clear and predictable.",
        phase1Title: "Consultation & Audit",
        phase1Desc: "We analyze your site conditions, structural load requirements, and project budget to map out the ideal engineering path forward.",
        phase2Title: "Design & 3D Modeling",
        phase2Desc: "Our engineering studio converts your brief into a millimeter-accurate 3D BIM model, BNBC-compliant blueprints, and fixed cost estimation.",
        phase3Title: "Fabrication & Handover",
        phase3Desc: "Our factory fabricates certified high-tensile steel components, followed by safe on-site erection and guaranteed on-time handover.",
        processImageUrl: "/steel-building.jpg",
      },
    },
    {
      section: "banner",
      data: {
        bannerBadge: "BUILT WITH INTENT",
        bannerHeadline: "EVERY DETAIL DESIGNED AND BUILT BY ONE DEDICATED TEAM",
        bannerSubtitle: "From the first sketch to the final finish, your home is delivered by the same hands, no handoffs, no surprises.",
        bannerImageUrl: "/Sunset Concrete Construction Skyline.png",
      },
    },
    {
      section: "footer",
      data: {
        footerBio: "Nirman BSB is the specialized structural engineering, architectural consultancy, and turnkey construction wing of Bangladesh Steel Builders Ltd.",
        trustBadge: "BNBC & AISC Structural Safety Certified",
        copyrightText: `© ${new Date().getFullYear()} Nirman BSB • A Concern of Bangladesh Steel Builders Ltd. All rights reserved.`,
      },
    },
  ];

  for (const sec of sections) {
    await prisma.siteContent.upsert({
      where: { section: sec.section },
      update: { data: sec.data },
      create: { section: sec.section, data: sec.data },
    });
  }
  console.log(`✅ ${sections.length} Site Content sections seeded.`);

  // 6. Seed Company Settings
  await prisma.companySettings.upsert({
    where: { id: "default" },
    update: {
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
      founderBio: "Since 2009, Bangladesh Steel Builders Ltd. has pioneered modern pre-engineered steel buildings (PEB), classical steel duplex villas, and innovative rooftop architecture across Bangladesh.",
      facebookUrl: "https://facebook.com",
      youtubeUrl: "https://youtube.com",
      linkedinUrl: "https://linkedin.com",
    },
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
      founderBio: "Since 2009, Bangladesh Steel Builders Ltd. has pioneered modern pre-engineered steel buildings (PEB), classical steel duplex villas, and innovative rooftop architecture across Bangladesh.",
      facebookUrl: "https://facebook.com",
      youtubeUrl: "https://youtube.com",
      linkedinUrl: "https://linkedin.com",
    },
  });
  console.log("✅ Company settings seeded.");

  console.log("🎉 Nirman BSB Database Seeding Complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
