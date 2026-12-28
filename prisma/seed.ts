import { PrismaClient, LeadSource, LeadStatus, UrgencyLevel, ConsultationMode, MediaFormat } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Advocate Kanika Bhardwaj Digital Chamber database...");

  const existingLeads = await prisma.lead.count();
  if (existingLeads === 0) {
    const sampleLeads = [
      {
        name: "Ananya Sharma",
        phone: "+91 98114 22891",
        email: "ananya.sharma@example.com",
        city: "South Delhi",
        matterCategory: "Family & Matrimonial Law",
        urgency: UrgencyLevel.IMMEDIATE,
        preferredMode: ConsultationMode.CHAMBER,
        summary:
          "Seeking legal representation for a contested maintenance and child custody matter pending before Saket Family Court.",
        source: LeadSource.WEBSITE,
        status: LeadStatus.BOOKED,
        assignedTo: "Adv. Kanika Bhardwaj",
        events: {
          create: [
            {
              type: "LEAD_CREATED",
              payload: { channel: "WEBSITE", formStepCount: 5 },
            },
            {
              type: "STATUS_CHANGED",
              payload: { from: "NEW", to: "BOOKED", slot: "Tomorrow, 4:30 PM (Hauz Khas Chamber)" },
            },
          ],
        },
      },
      {
        name: "Rohan Malhotra",
        phone: "+91 98731 55012",
        email: "rohan.malhotra@example.com",
        city: "Gurugram",
        matterCategory: "Criminal Law",
        urgency: UrgencyLevel.IMMEDIATE,
        preferredMode: ConsultationMode.PHONE,
        summary:
          "Urgent anticipatory bail consultation regarding an FIR registered under BNS Section 318 at a Delhi Police station.",
        source: LeadSource.INSTAGRAM,
        status: LeadStatus.NEW,
        assignedTo: "Chamber Desk",
        events: {
          create: [
            {
              type: "WEBHOOK_RECEIVED",
              payload: { platform: "INSTAGRAM", handle: "@rohan_m92", trigger: "Story Reply - Bail Rights" },
            },
          ],
        },
      },
      {
        name: "Meera Nair",
        phone: "+91 99102 88430",
        email: "meera.nair@example.com",
        city: "Noida",
        matterCategory: "Civil & Property Litigation",
        urgency: UrgencyLevel.THIS_WEEK,
        preferredMode: ConsultationMode.VIDEO,
        summary:
          "Builder delay and RERA execution order enforcement for a residential flat in Sector 150, Noida; seeking High Court writ advice.",
        source: LeadSource.YOUTUBE,
        status: LeadStatus.CONTACTED,
        assignedTo: "Adv. Kanika Bhardwaj",
        events: {
          create: [
            {
              type: "LEAD_CREATED",
              payload: { channel: "YOUTUBE", videoRef: "RERA-Execution-Delhi-NCR" },
            },
            {
              type: "CALL_LOGGED",
              payload: { durationSec: 420, note: "Documents requested via WhatsApp" },
            },
          ],
        },
      },
      {
        name: "Vikramaditya Kapoor",
        phone: "+91 98100 71234",
        email: "vikram@kapoorventures.in",
        city: "New Delhi (Connaught Place)",
        matterCategory: "Corporate & Legal Advisory",
        urgency: UrgencyLevel.FLEXIBLE,
        preferredMode: ConsultationMode.CHAMBER,
        summary:
          "Shareholder agreement review and founder dispute resolution advisory for a Series-A Delhi-based D2C brand.",
        source: LeadSource.WHATSAPP,
        status: LeadStatus.CONVERTED,
        assignedTo: "Adv. Kanika Bhardwaj",
        events: {
          create: [
            {
              type: "WEBHOOK_RECEIVED",
              payload: { platform: "WHATSAPP", waId: "919810071234" },
            },
            {
              type: "STATUS_CHANGED",
              payload: { from: "BOOKED", to: "CONVERTED", retainerSigned: true },
            },
          ],
        },
      },
    ];

    for (const lead of sampleLeads) {
      await prisma.lead.create({ data: lead });
    }
  }

  const existingMedia = await prisma.mediaItem.count();
  if (existingMedia === 0) {
    await prisma.mediaItem.createMany({
      data: [
        {
          title: "Zero FIR vs. Regular FIR under BNSS: What Every Citizen Must Know",
          slug: "zero-fir-vs-regular-fir-bnss",
          format: MediaFormat.REEL,
          category: "Criminal Law",
          excerpt:
            "Police cannot refuse to register an FIR citing territorial jurisdiction. Here is how Section 173 of the Bharatiya Nagarik Suraksha Sanhita protects you.",
          content:
            "Under Section 173 of the BNSS (formerly Section 154 CrPC), any information relating to the commission of a cognizable offence can be recorded at any police station irrespective of where the incident occurred. The station must register a Zero FIR and transfer it to the jurisdictional station.",
          mediaUrl: "https://www.instagram.com/advocate.kanika/",
          duration: "01:18",
          featured: true,
        },
        {
          title: "Mutual Consent Divorce in Delhi: 6-Month Cooling-Off Waiver Explained",
          slug: "mutual-consent-divorce-cooling-off-waiver",
          format: MediaFormat.YOUTUBE,
          category: "Family & Matrimonial Law",
          excerpt:
            "A practical walkthrough of Amardeep Singh v. Harveen Kaur guidelines and when Family Courts in Saket, Patiala House, and Rohini waive the statutory 6-month period.",
          content:
            "When parties have been living separately for over 18 months and all issues regarding alimony, stridhan, and custody are settled, an application under Section 13B(2) read with Supreme Court guidelines allows waiver of the cooling-off period.",
          mediaUrl: "https://www.youtube.com/",
          duration: "08:42",
          featured: true,
        },
        {
          title: "Property Co-Ownership & Partition Suits: Protecting Ancestral Rights",
          slug: "property-co-ownership-partition-suits-delhi",
          format: MediaFormat.ARTICLE,
          category: "Civil & Property Litigation",
          excerpt:
            "Understanding preliminary vs. final decrees in partition suits before the Delhi High Court and District Courts, plus interim injunctions against third-party alienation.",
          content:
            "In disputes involving joint family or co-owned urban properties in Delhi, securing an ad-interim ex-parte injunction under Order XXXIX Rules 1 & 2 CPC is critical to prevent creation of third-party rights during pendency.",
          duration: "5 min read",
          featured: false,
        },
      ],
    });
  }

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
