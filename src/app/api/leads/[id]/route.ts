import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized, isAdminConfigured } from "@/lib/auth";
import { LeadStoreConfigError, updateLead } from "@/lib/lead-store";
import { updateLeadSchema } from "@/lib/validations";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = updateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid update payload.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const { lead, storageMode } = await updateLead(id, parsed.data);
    if (!lead) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({ lead, storageMode });
  } catch (err) {
    if (err instanceof LeadStoreConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    throw err;
  }
}
