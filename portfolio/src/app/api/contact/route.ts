import { Resend } from "resend";
import { identity } from "@/lib/content";
import { checkRateLimit } from "@/lib/rate-limit";
import { validateContactForm, hasErrors, type ContactFormData } from "@/lib/contact-validation";

const submittedFrom = `${identity.name} Portfolio`;

// A public POST endpoint — treat every input as untrusted. No caching (POST
// handlers aren't cached by Next.js regardless), always runs at request time.

const MAX_BODY_BYTES = 20_000; // generous for the form's own max field lengths

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeError(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return safeError("Request too large.", 413);
  }

  const ip = getClientIp(request);
  const { allowed } = checkRateLimit(ip);
  if (!allowed) {
    return safeError("Too many messages sent recently. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return safeError("Invalid request.", 400);
  }

  if (typeof body !== "object" || body === null) {
    return safeError("Invalid request.", 400);
  }

  const raw = body as Record<string, unknown>;
  const toStr = (v: unknown) => (typeof v === "string" ? v : "");

  // Honeypot: a real visitor never sees or fills this field. If it has a
  // value, silently pretend success rather than tipping off the bot.
  if (toStr(raw.website).trim().length > 0) {
    return Response.json({ ok: true });
  }

  const data: ContactFormData = {
    name: toStr(raw.name),
    email: toStr(raw.email),
    subject: toStr(raw.subject),
    message: toStr(raw.message),
    company: toStr(raw.company),
  };

  const errors = validateContactForm(data);
  if (hasErrors(errors)) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not configured.");
    return safeError("Something went wrong. Please try again.", 500);
  }

  const name = data.name.trim();
  const email = data.email.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();
  const company = data.company.trim();

  const textBody = [
    "New portfolio contact",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
    "",
    `Submitted from: ${submittedFrom}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, sans-serif; color: #111; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New portfolio contact</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #ddd;" />
      <p style="color: #888; font-size: 12px;">Submitted from: ${escapeHtml(submittedFrom)}</p>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: identity.email,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      console.error("[contact] Resend rejected the message:", error);
      return safeError("Something went wrong. Please try again.", 500);
    }
  } catch (err) {
    console.error("[contact] Unexpected error sending email:", err);
    return safeError("Something went wrong. Please try again.", 500);
  }

  return Response.json({ ok: true });
}
