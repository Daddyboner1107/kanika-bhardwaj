import { prisma, resolveDatabaseUrl } from "@/lib/prisma";
import type {
  ConsultationMode,
  CreateLeadInput,
  LeadSource,
  LeadStatus,
  UpdateLeadInput,
  UrgencyLevel,
} from "@/lib/validations";

export interface LeadEventDTO {
  id: string;
  leadId: string;
  type: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface LeadDTO {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  city: string;
  matterCategory: string;
  urgency: UrgencyLevel;
  preferredMode: ConsultationMode;
  summary: string;
  source: LeadSource;
  status: LeadStatus;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
  events: LeadEventDTO[];
}

export interface LeadFilters {
  status?: LeadStatus | "ALL";
  source?: LeadSource | "ALL";
  search?: string;
}

export interface LeadStats {
  total: number;
  newToday: number;
  bySource: Record<LeadSource, number>;
  byStatus: Record<LeadStatus, number>;
  storageMode: "postgresql" | "memory-fallback";
}

const now = Date.now();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();

const SEED_LEADS: LeadDTO[] = [
  {
    id: "lead_01_ananya",
    name: "Ananya Sharma",
    phone: "+91 98114 22891",
    email: "ananya.sharma@example.com",
    city: "South Delhi",
    matterCategory: "Family & Matrimonial Law",
    urgency: "IMMEDIATE",
    preferredMode: "CHAMBER",
    summary:
      "Seeking legal representation for a contested maintenance and child custody matter pending before Saket Family Court.",
    source: "WEBSITE",
    status: "BOOKED",
    assignedTo: "Adv. Kanika Bhardwaj",
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(1),
    events: [
      {
        id: "evt_01",
        leadId: "lead_01_ananya",
        type: "LEAD_CREATED",
        payload: { channel: "WEBSITE", preferredMode: "CHAMBER" },
        createdAt: hoursAgo(2),
      },
      {
        id: "evt_02",
        leadId: "lead_01_ananya",
        type: "STATUS_CHANGED",
        payload: {
          from: "NEW",
          to: "BOOKED",
          note: "Scheduled for 4:30 PM at Hauz Khas Chamber",
        },
        createdAt: hoursAgo(1),
      },
    ],
  },
  {
    id: "lead_02_rohan",
    name: "Rohan Malhotra",
    phone: "+91 98731 55012",
    email: "rohan.malhotra@example.com",
    city: "Gurugram",
    matterCategory: "Criminal Law",
    urgency: "IMMEDIATE",
    preferredMode: "PHONE",
    summary:
      "Urgent anticipatory bail consultation regarding an FIR registered under BNS Section 318 at a Delhi Police station.",
    source: "INSTAGRAM",
    status: "NEW",
    assignedTo: "Chamber Desk",
    createdAt: hoursAgo(4),
    updatedAt: hoursAgo(4),
    events: [
      {
        id: "evt_03",
        leadId: "lead_02_rohan",
        type: "WEBHOOK_RECEIVED",
        payload: {
          platform: "INSTAGRAM",
          handle: "@rohan_m92",
          trigger: "Reel DM: Zero FIR & Bail Rights",
        },
        createdAt: hoursAgo(4),
      },
    ],
  },
  {
    id: "lead_03_meera",
    name: "Meera Nair",
    phone: "+91 99102 88430",
    email: "meera.nair@example.com",
    city: "Noida",
    matterCategory: "Civil & Property Litigation",
    urgency: "THIS_WEEK",
    preferredMode: "VIDEO",
    summary:
      "Builder delay and RERA execution order enforcement for a residential flat in Sector 150, Noida; seeking High Court writ advice.",
    source: "YOUTUBE",
    status: "CONTACTED",
    assignedTo: "Adv. Kanika Bhardwaj",
    createdAt: hoursAgo(19),
    updatedAt: hoursAgo(10),
    events: [
      {
        id: "evt_04",
        leadId: "lead_03_meera",
        type: "LEAD_CREATED",
        payload: { channel: "YOUTUBE", videoRef: "RERA-Execution-Delhi-NCR" },
        createdAt: hoursAgo(19),
      },
      {
        id: "evt_05",
        leadId: "lead_03_meera",
        type: "STATUS_CHANGED",
        payload: {
          from: "NEW",
          to: "CONTACTED",
          note: "Requested RERA order PDF prior to video conference",
        },
        createdAt: hoursAgo(10),
      },
    ],
  },
  {
    id: "lead_04_vikram",
    name: "Vikramaditya Kapoor",
    phone: "+91 98100 71234",
    email: "vikram@kapoorventures.in",
    city: "New Delhi (Connaught Place)",
    matterCategory: "Corporate & Legal Advisory",
    urgency: "FLEXIBLE",
    preferredMode: "CHAMBER",
    summary:
      "Shareholder agreement review and founder dispute resolution advisory for a Series-A Delhi-based D2C brand.",
    source: "WHATSAPP",
    status: "CONVERTED",
    assignedTo: "Adv. Kanika Bhardwaj",
    createdAt: hoursAgo(36),
    updatedAt: hoursAgo(14),
    events: [
      {
        id: "evt_06",
        leadId: "lead_04_vikram",
        type: "WEBHOOK_RECEIVED",
        payload: { platform: "WHATSAPP", waId: "919810071234" },
        createdAt: hoursAgo(36),
      },
      {
        id: "evt_07",
        leadId: "lead_04_vikram",
        type: "STATUS_CHANGED",
        payload: {
          from: "BOOKED",
          to: "CONVERTED",
          note: "Retainer executed for commercial advisory",
        },
        createdAt: hoursAgo(14),
      },
    ],
  },
];

const globalForStore = globalThis as unknown as {
  __kbMemoryLeads?: LeadDTO[];
  __kbDbWarned?: boolean;
};

function getMemoryLeads(): LeadDTO[] {
  if (!globalForStore.__kbMemoryLeads) {
    globalForStore.__kbMemoryLeads = structuredClone(SEED_LEADS);
  }
  return globalForStore.__kbMemoryLeads;
}

export class LeadStoreConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadStoreConfigError";
  }
}

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production";
}

function warnDbFallback(err: unknown) {
  if (!globalForStore.__kbDbWarned) {
    globalForStore.__kbDbWarned = true;
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(
      `[LeadStore] PostgreSQL unavailable (${msg.split("\n")[0]}). Using in-memory chamber store.`
    );
  }
}

function serializePrismaLead(lead: {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  city: string;
  matterCategory: string;
  urgency: string;
  preferredMode: string;
  summary: string;
  source: string;
  status: string;
  assignedTo: string | null;
  createdAt: Date;
  updatedAt: Date;
  events: Array<{
    id: string;
    leadId: string;
    type: string;
    payload: unknown;
    createdAt: Date;
  }>;
}): LeadDTO {
  return {
    id: lead.id,
    name: lead.name,
    phone: lead.phone,
    email: lead.email,
    city: lead.city,
    matterCategory: lead.matterCategory,
    urgency: lead.urgency as UrgencyLevel,
    preferredMode: lead.preferredMode as ConsultationMode,
    summary: lead.summary,
    source: lead.source as LeadSource,
    status: lead.status as LeadStatus,
    assignedTo: lead.assignedTo,
    createdAt: lead.createdAt.toISOString(),
    updatedAt: lead.updatedAt.toISOString(),
    events: lead.events.map((evt) => ({
      id: evt.id,
      leadId: evt.leadId,
      type: evt.type,
      payload:
        typeof evt.payload === "object" && evt.payload !== null
          ? (evt.payload as Record<string, unknown>)
          : { raw: evt.payload },
      createdAt: evt.createdAt.toISOString(),
    })),
  };
}

export async function listLeads(filters: LeadFilters = {}): Promise<{
  leads: LeadDTO[];
  storageMode: "postgresql" | "memory-fallback";
}> {
  if (resolveDatabaseUrl()) {
    try {
      const where: Record<string, unknown> = {};
      if (filters.status && filters.status !== "ALL") {
        where.status = filters.status;
      }
      if (filters.source && filters.source !== "ALL") {
        where.source = filters.source;
      }
      if (filters.search?.trim()) {
        const q = filters.search.trim();
        where.OR = [
          { name: { contains: q, mode: "insensitive" } },
          { phone: { contains: q, mode: "insensitive" } },
          { city: { contains: q, mode: "insensitive" } },
          { matterCategory: { contains: q, mode: "insensitive" } },
          { summary: { contains: q, mode: "insensitive" } },
        ];
      }

      const rows = await prisma.lead.findMany({
        where,
        include: {
          events: { orderBy: { createdAt: "desc" } },
        },
        orderBy: { createdAt: "desc" },
      });

      return {
        leads: rows.map(serializePrismaLead),
        storageMode: "postgresql",
      };
    } catch (err) {
      if (isProductionRuntime()) {
        throw new LeadStoreConfigError(
          "Chamber database is unreachable in production."
        );
      }
      warnDbFallback(err);
    }
  } else if (isProductionRuntime()) {
    throw new LeadStoreConfigError(
      "Server configuration error: DATABASE_URL is not configured in production."
    );
  }

  let items = [...getMemoryLeads()];
  if (filters.status && filters.status !== "ALL") {
    items = items.filter((l) => l.status === filters.status);
  }
  if (filters.source && filters.source !== "ALL") {
    items = items.filter((l) => l.source === filters.source);
  }
  if (filters.search?.trim()) {
    const q = filters.search.trim().toLowerCase();
    items = items.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.matterCategory.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q)
    );
  }

  items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return { leads: items, storageMode: "memory-fallback" };
}

export async function createLead(
  input: CreateLeadInput,
  eventType = "LEAD_CREATED",
  eventPayload: Record<string, unknown> = {}
): Promise<{ lead: LeadDTO; storageMode: "postgresql" | "memory-fallback" }> {
  const cleanEmail = input.email?.trim() ? input.email.trim() : null;

  if (resolveDatabaseUrl()) {
    try {
      const created = await prisma.lead.create({
        data: {
          name: input.name,
          phone: input.phone,
          email: cleanEmail,
          city: input.city,
          matterCategory: input.matterCategory,
          urgency: input.urgency,
          preferredMode: input.preferredMode,
          summary: input.summary,
          source: input.source,
          status: "NEW",
          assignedTo: "Chamber Desk",
          events: {
            create: {
              type: eventType,
              payload: {
                channel: input.source,
                preferredMode: input.preferredMode,
                urgency: input.urgency,
                ...eventPayload,
              } as never,
            },
          },
        },
        include: { events: { orderBy: { createdAt: "desc" } } },
      });

      return {
        lead: serializePrismaLead(created),
        storageMode: "postgresql",
      };
    } catch (err) {
      if (isProductionRuntime()) {
        throw new LeadStoreConfigError(
          "Chamber database is unreachable in production."
        );
      }
      warnDbFallback(err);
    }
  } else if (isProductionRuntime()) {
    throw new LeadStoreConfigError(
      "Server configuration error: DATABASE_URL is not configured in production."
    );
  }

  const timestamp = new Date().toISOString();
  const id = `lead_${crypto.randomUUID().slice(0, 8)}`;
  const newLead: LeadDTO = {
    id,
    name: input.name,
    phone: input.phone,
    email: cleanEmail,
    city: input.city,
    matterCategory: input.matterCategory,
    urgency: input.urgency,
    preferredMode: input.preferredMode,
    summary: input.summary,
    source: input.source,
    status: "NEW",
    assignedTo: "Chamber Desk",
    createdAt: timestamp,
    updatedAt: timestamp,
    events: [
      {
        id: `evt_${crypto.randomUUID().slice(0, 8)}`,
        leadId: id,
        type: eventType,
        payload: {
          channel: input.source,
          preferredMode: input.preferredMode,
          urgency: input.urgency,
          ...eventPayload,
        },
        createdAt: timestamp,
      },
    ],
  };

  getMemoryLeads().unshift(newLead);
  return { lead: newLead, storageMode: "memory-fallback" };
}

export async function updateLead(
  id: string,
  input: UpdateLeadInput
): Promise<{
  lead: LeadDTO | null;
  storageMode: "postgresql" | "memory-fallback";
}> {
  if (resolveDatabaseUrl()) {
    try {
      const existing = await prisma.lead.findUnique({ where: { id } });
      if (!existing) {
        return { lead: null, storageMode: "postgresql" };
      }

      const eventsToCreate: Array<{ type: string; payload: never }> = [];

      if (input.status && input.status !== existing.status) {
        eventsToCreate.push({
          type: "STATUS_CHANGED",
          payload: {
            from: existing.status,
            to: input.status,
            ...(input.note ? { note: input.note } : {}),
          } as never,
        });
      } else if (input.note) {
        eventsToCreate.push({
          type: "NOTE_ADDED",
          payload: { note: input.note } as never,
        });
      }

      if (
        input.assignedTo !== undefined &&
        input.assignedTo !== existing.assignedTo
      ) {
        eventsToCreate.push({
          type: "ASSIGNMENT_UPDATED",
          payload: {
            from: existing.assignedTo,
            to: input.assignedTo,
          } as never,
        });
      }

      const updated = await prisma.lead.update({
        where: { id },
        data: {
          ...(input.status !== undefined ? { status: input.status } : {}),
          ...(input.assignedTo !== undefined
            ? { assignedTo: input.assignedTo }
            : {}),
          ...(eventsToCreate.length > 0
            ? { events: { create: eventsToCreate } }
            : {}),
        },
        include: { events: { orderBy: { createdAt: "desc" } } },
      });

      return {
        lead: serializePrismaLead(updated),
        storageMode: "postgresql",
      };
    } catch (err) {
      if (isProductionRuntime()) {
        throw new LeadStoreConfigError(
          "Chamber database is unreachable in production."
        );
      }
      warnDbFallback(err);
    }
  } else if (isProductionRuntime()) {
    throw new LeadStoreConfigError(
      "Server configuration error: DATABASE_URL is not configured in production."
    );
  }

  const leads = getMemoryLeads();
  const target = leads.find((l) => l.id === id);
  if (!target) {
    return { lead: null, storageMode: "memory-fallback" };
  }

  const timestamp = new Date().toISOString();

  if (input.status && input.status !== target.status) {
    target.events.unshift({
      id: `evt_${crypto.randomUUID().slice(0, 8)}`,
      leadId: target.id,
      type: "STATUS_CHANGED",
      payload: {
        from: target.status,
        to: input.status,
        ...(input.note ? { note: input.note } : {}),
      },
      createdAt: timestamp,
    });
    target.status = input.status;
  } else if (input.note) {
    target.events.unshift({
      id: `evt_${crypto.randomUUID().slice(0, 8)}`,
      leadId: target.id,
      type: "NOTE_ADDED",
      payload: { note: input.note },
      createdAt: timestamp,
    });
  }

  if (
    input.assignedTo !== undefined &&
    input.assignedTo !== target.assignedTo
  ) {
    target.events.unshift({
      id: `evt_${crypto.randomUUID().slice(0, 8)}`,
      leadId: target.id,
      type: "ASSIGNMENT_UPDATED",
      payload: { from: target.assignedTo, to: input.assignedTo },
      createdAt: timestamp,
    });
    target.assignedTo = input.assignedTo;
  }

  target.updatedAt = timestamp;
  return { lead: target, storageMode: "memory-fallback" };
}

export function computeLeadStats(
  leads: LeadDTO[],
  storageMode: "postgresql" | "memory-fallback"
): LeadStats {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const bySource: Record<LeadSource, number> = {
    WEBSITE: 0,
    INSTAGRAM: 0,
    WHATSAPP: 0,
    YOUTUBE: 0,
    MANUAL: 0,
  };

  const byStatus: Record<LeadStatus, number> = {
    NEW: 0,
    CONTACTED: 0,
    BOOKED: 0,
    CONVERTED: 0,
    CLOSED: 0,
  };

  let newToday = 0;

  for (const lead of leads) {
    bySource[lead.source] = (bySource[lead.source] ?? 0) + 1;
    byStatus[lead.status] = (byStatus[lead.status] ?? 0) + 1;
    if (new Date(lead.createdAt) >= startOfToday) {
      newToday += 1;
    }
  }

  return {
    total: leads.length,
    newToday,
    bySource,
    byStatus,
    storageMode,
  };
}
