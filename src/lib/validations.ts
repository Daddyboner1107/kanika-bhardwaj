import { z } from "zod";

export const LeadSourceEnum = z.enum([
  "WEBSITE",
  "INSTAGRAM",
  "WHATSAPP",
  "YOUTUBE",
  "MANUAL",
]);

export const LeadStatusEnum = z.enum([
  "NEW",
  "CONTACTED",
  "BOOKED",
  "CONVERTED",
  "CLOSED",
]);

export const UrgencyLevelEnum = z.enum(["IMMEDIATE", "THIS_WEEK", "FLEXIBLE"]);

export const ConsultationModeEnum = z.enum(["CHAMBER", "VIDEO", "PHONE"]);

export type LeadSource = z.infer<typeof LeadSourceEnum>;
export type LeadStatus = z.infer<typeof LeadStatusEnum>;
export type UrgencyLevel = z.infer<typeof UrgencyLevelEnum>;
export type ConsultationMode = z.infer<typeof ConsultationModeEnum>;

export const createLeadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be under 120 characters."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{8,20}$/,
      "Please provide a valid phone or WhatsApp number."
    ),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .optional()
    .or(z.literal("")),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city or jurisdiction.")
    .max(100),
  matterCategory: z
    .string()
    .trim()
    .min(2, "Please select a practice area or matter category.")
    .max(120),
  urgency: UrgencyLevelEnum.default("THIS_WEEK"),
  preferredMode: ConsultationModeEnum.default("CHAMBER"),
  summary: z
    .string()
    .trim()
    .min(10, "Please share a brief summary (at least 10 characters).")
    .max(2500, "Summary must be under 2,500 characters."),
  source: LeadSourceEnum.optional().default("WEBSITE"),
});

export const updateLeadSchema = z
  .object({
    status: LeadStatusEnum.optional(),
    assignedTo: z.string().trim().max(120).nullable().optional(),
    note: z.string().trim().max(1000).optional(),
  })
  .refine(
    (data) =>
      data.status !== undefined ||
      data.assignedTo !== undefined ||
      (data.note !== undefined && data.note.length > 0),
    {
      message: "At least one field (status, assignedTo, or note) is required.",
    }
  );

export const instagramWebhookSchema = z.object({
  senderName: z.string().trim().min(1).default("Instagram User"),
  senderHandle: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  city: z.string().trim().default("Delhi NCR"),
  matterCategory: z.string().trim().default("General Legal Query"),
  message: z.string().trim().min(1, "Message text is required"),
  externalId: z.string().trim().optional(),
});

export const whatsappWebhookSchema = z.object({
  profileName: z.string().trim().min(1).default("WhatsApp Contact"),
  waId: z.string().trim().min(6, "WhatsApp ID / phone is required"),
  city: z.string().trim().default("Delhi NCR"),
  matterCategory: z.string().trim().default("General Legal Query"),
  text: z.string().trim().min(1, "Message text is required"),
  messageId: z.string().trim().optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
