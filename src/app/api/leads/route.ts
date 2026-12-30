import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized, isAdminConfigured } from "@/lib/auth";
import {
  computeLeadStats,
  createLead,
  LeadStoreConfigError,
  listLeads,
} from "@/lib/lead-store";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  createLeadSchema,
  LeadSourceEnum,
  LeadStatusEnum,
} from "@/lib/validations";

export async function POST(req: NextRequest) {
  const forwardedFor = req.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "local-client";

  const rate = checkRateLimit(`leads:post:${clientIp}`, 12, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many consultation requests. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createLeadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const { lead, storageMode } = await createLead(parsed.data, "LEAD_CREATED", {
      ip: clientIp,
    });

    return NextResponse.json(
      {
        lead,
        storageMode,
        message: "Consultation request logged successfully.",
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof LeadStoreConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    throw err;
  }
}

export async function GET(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Server configuration error: ADMIN_API_TOKEN is not configured." },
      { status: 503 }
    );
  }

  if (!isAdminAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized. Valid Chamber CRM token required." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawStatus = searchParams.get("status");
  const rawSource = searchParams.get("source");
  const search = searchParams.get("search") ?? undefined;

  const statusParsed =
    rawStatus && rawStatus !== "ALL"
      ? LeadStatusEnum.safeParse(rawStatus)
      : null;
  const sourceParsed =
    rawSource && rawSource !== "ALL"
      ? LeadSourceEnum.safeParse(rawSource)
      : null;

  try {
    const [{ leads, storageMode }, { leads: allLeads }] = await Promise.all([
      listLeads({
        status: statusParsed?.success ? statusParsed.data : "ALL",
        source: sourceParsed?.success ? sourceParsed.data : "ALL",
        search,
      }),
      listLeads(),
    ]);

    const stats = computeLeadStats(allLeads, storageMode);

    return NextResponse.json({ leads, stats });
  } catch (err) {
    if (err instanceof LeadStoreConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    throw err;
  }
}
