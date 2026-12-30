import { NextRequest, NextResponse } from "next/server";
import { createLead, LeadStoreConfigError } from "@/lib/lead-store";
import { whatsappWebhookSchema } from "@/lib/validations";

/**
 * WhatsApp Business Cloud API Verification (GET)
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken =
    process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN?.trim() ||
    (process.env.NODE_ENV === "production" ? null : "kb-wa-verify-token");

  if (!expectedToken) {
    return NextResponse.json(
      { error: "WhatsApp webhook verification token is not configured." },
      { status: 503 }
    );
  }

  if (mode === "subscribe" && token === expectedToken && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json(
    { error: "WhatsApp webhook verification failed." },
    { status: 403 }
  );
}

/**
 * WhatsApp Business Cloud API / Interakt / Wati Receiver (POST)
 */
export async function POST(req: NextRequest) {
  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Extract Meta WhatsApp Cloud API nested payload if present
  const entry = Array.isArray(rawBody.entry) ? rawBody.entry[0] : undefined;
  const change =
    entry && typeof entry === "object" && Array.isArray((entry as Record<string, unknown>).changes)
      ? ((entry as Record<string, unknown>).changes as Array<Record<string, unknown>>)[0]
      : undefined;
  const value =
    change && typeof change === "object"
      ? (change.value as Record<string, unknown> | undefined)
      : undefined;
  const firstMessage =
    value && Array.isArray(value.messages)
      ? (value.messages[0] as Record<string, unknown> | undefined)
      : undefined;
  const firstContact =
    value && Array.isArray(value.contacts)
      ? (value.contacts[0] as Record<string, unknown> | undefined)
      : undefined;

  const candidate = firstMessage
    ? {
        profileName: String(
          (firstContact?.profile as Record<string, unknown> | undefined)?.name ??
            "WhatsApp Contact"
        ),
        waId: String(firstMessage.from ?? firstContact?.wa_id ?? "910000000000"),
        text: String(
          (firstMessage.text as Record<string, unknown> | undefined)?.body ??
            "Incoming WhatsApp inquiry"
        ),
        messageId: String(firstMessage.id ?? ""),
      }
    : rawBody;

  const parsed = whatsappWebhookSchema.safeParse(candidate);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid WhatsApp webhook payload.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  try {
    const { lead } = await createLead(
      {
        name: data.profileName,
        phone: data.waId.startsWith("+") ? data.waId : `+${data.waId}`,
        email: "",
        city: data.city,
        matterCategory: data.matterCategory,
        urgency: "THIS_WEEK",
        preferredMode: "PHONE",
        summary: data.text,
        source: "WHATSAPP",
      },
      "WEBHOOK_RECEIVED",
      {
        platform: "WHATSAPP",
        waId: data.waId,
        messageId: data.messageId,
      }
    );

    return NextResponse.json({ received: true, leadId: lead.id }, { status: 201 });
  } catch (err) {
    if (err instanceof LeadStoreConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    throw err;
  }
}
