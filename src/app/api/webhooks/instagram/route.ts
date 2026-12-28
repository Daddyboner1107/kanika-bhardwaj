import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/lead-store";
import { instagramWebhookSchema } from "@/lib/validations";

/**
 * Meta Graph API / Instagram Webhook Verification (GET)
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const expectedToken =
    process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN || "kb-ig-verify-token";

  if (mode === "subscribe" && token === expectedToken && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json(
    { error: "Instagram webhook verification failed." },
    { status: 403 }
  );
}

/**
 * Instagram DM / ManyChat Lead Receiver (POST)
 * Accepts either normalized ManyChat JSON or Meta Graph API entry payloads.
 */
export async function POST(req: NextRequest) {
  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Support Meta Graph API nested structure if present
  const entry = Array.isArray(rawBody.entry) ? rawBody.entry[0] : undefined;
  const messaging =
    entry && typeof entry === "object" && Array.isArray((entry as Record<string, unknown>).messaging)
      ? ((entry as Record<string, unknown>).messaging as Array<Record<string, unknown>>)[0]
      : undefined;

  const candidate = messaging
    ? {
        senderName: "Instagram DM Lead",
        senderHandle: String(
          (messaging.sender as Record<string, unknown> | undefined)?.id ?? "ig_user"
        ),
        message: String(
          (messaging.message as Record<string, unknown> | undefined)?.text ??
            "Incoming Instagram DM inquiry"
        ),
        externalId: String(
          (messaging.message as Record<string, unknown> | undefined)?.mid ?? ""
        ),
      }
    : rawBody;

  const parsed = instagramWebhookSchema.safeParse(candidate);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid Instagram webhook payload.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const { lead } = await createLead(
    {
      name: data.senderName,
      phone: data.phone || "DM Pending Phone",
      email: "",
      city: data.city,
      matterCategory: data.matterCategory,
      urgency: "THIS_WEEK",
      preferredMode: "PHONE",
      summary: data.message,
      source: "INSTAGRAM",
    },
    "WEBHOOK_RECEIVED",
    {
      platform: "INSTAGRAM",
      senderHandle: data.senderHandle,
      externalId: data.externalId,
    }
  );

  return NextResponse.json({ received: true, leadId: lead.id }, { status: 201 });
}
