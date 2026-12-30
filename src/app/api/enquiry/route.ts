import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE_COPY } from "@/content/site";
import { checkRateLimit } from "@/lib/rateLimit";

interface EnquiryPayload {
  name?: unknown;
  brand?: unknown;
  contact?: unknown;
  email?: unknown; // Optional backwards compatibility
  services?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot
}

const VALID_SERVICES = new Set(SITE_COPY.services.items.map((s) => s.title));
const VALID_BUDGETS = new Set(["", ...SITE_COPY.contact.budgets]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmailOrWhatsApp(value: string): {
  valid: boolean;
  isEmail: boolean;
} {
  if (EMAIL_RE.test(value) && value.length <= 200) {
    return { valid: true, isEmail: true };
  }
  const digits = value.replaceAll(/[\s\-()+.]/g, "");
  if (/^\d{7,15}$/.test(digits)) {
    return { valid: true, isEmail: false };
  }
  return { valid: false, isEmail: false };
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many enquiries sent recently. Please try again later.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot check: silently succeed without dispatching email
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Enquiry received. We will reply with next steps soon.",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const brand = typeof body.brand === "string" ? body.brand.trim() : "";
  const rawContact =
    typeof body.contact === "string"
      ? body.contact.trim()
      : typeof body.email === "string"
      ? body.email.trim()
      : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const budget = typeof body.budget === "string" ? body.budget.trim() : "";
  const services = Array.isArray(body.services)
    ? body.services
        .filter((s): s is string => typeof s === "string")
        .filter((s) => VALID_SERVICES.has(s))
    : [];

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (brand.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Brand / company name is too long." },
      { status: 400 }
    );
  }

  const contactCheck = isValidEmailOrWhatsApp(rawContact);
  if (!contactCheck.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid email address or WhatsApp number.",
      },
      { status: 400 }
    );
  }

  if (!VALID_BUDGETS.has(budget)) {
    return NextResponse.json(
      { ok: false, error: "Invalid budget selection." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please share a short project brief (10–3000 characters).",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.ENQUIRY_TO?.trim() || "collab@hvdcreative4os.in";
  const fromAddress =
    process.env.ENQUIRY_FROM?.trim() || "HVD Website <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry delivery is not configured yet. Please email collab@hvdcreative4os.in or reach out on Instagram @user.hvd in the meantime.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const safeBrand = brand || "Not provided";
    const safeServices =
      services.length > 0 ? services.join(", ") : "None selected";
    const safeBudget = budget || "Not specified";

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      ...(contactCheck.isEmail ? { replyTo: rawContact } : {}),
      subject: `New HVD Enquiry — ${name}${brand ? ` (${brand})` : ""}`,
      text: [
        `Name: ${name}`,
        `Brand / company: ${safeBrand}`,
        `Email or WhatsApp: ${rawContact}`,
        `Services: ${safeServices}`,
        `Budget: ${safeBudget}`,
        "",
        "Project brief:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: system-ui, sans-serif; color: #1A1A1A; max-width: 600px;">
          <h2 style="margin-bottom: 12px;">New HVD Enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Brand / company:</strong> ${escapeHtml(safeBrand)}</p>
          <p><strong>Email or WhatsApp:</strong> ${escapeHtml(rawContact)}</p>
          <p><strong>Services:</strong> ${escapeHtml(safeServices)}</p>
          <p><strong>Budget:</strong> ${escapeHtml(safeBudget)}</p>
          <hr style="border: 0; border-top: 1px solid #ddd; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Could not deliver enquiry right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Enquiry received. We will reply with next steps soon.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error sending enquiry." },
      { status: 500 }
    );
  }
}
