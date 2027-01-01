interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  inquiryType?: string;
  website?: string; // silent honeypot
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  let body: ContactPayload = {};
  try {
    body =
      typeof req.body === "string"
        ? (JSON.parse(req.body) as ContactPayload)
        : ((req.body ?? {}) as ContactPayload);
  } catch {
    res.status(400).json({ ok: false, error: "Invalid JSON request body." });
    return;
  }

  // Silently accept honeypot triggers so automated bots don't retry
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, id: "filtered" });
    return;
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const inquiryType =
    typeof body.inquiryType === "string" && body.inquiryType.trim()
      ? body.inquiryType.trim()
      : "General Inquiry";

  if (!name || name.length > 120) {
    res.status(400).json({ ok: false, error: "Please provide a valid name." });
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    res.status(400).json({ ok: false, error: "Please provide a valid email address." });
    return;
  }

  if (message.length < 10 || message.length > 5000) {
    res.status(400).json({
      ok: false,
      error: "Message must be between 10 and 5000 characters.",
    });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    res.status(503).json({
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      error: "RESEND_API_KEY is not configured in Vercel environment variables.",
    });
    return;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "shauryagupta9411@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const safeSubject = subject || `Message from ${name}`;
  const fullSubject = `[Portfolio · ${inquiryType}] ${safeSubject}`.slice(0, 200);

  const textBody = [
    `New portfolio inquiry via Vercel /api/contact`,
    ``,
    `Type: ${inquiryType}`,
    `From: ${name} <${email}>`,
    `Subject: ${safeSubject}`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #000000; color: #f4f4f5; padding: 28px; border-radius: 12px; border: 1px solid #27272a; max-width: 600px;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #a1a1aa; margin: 0 0 12px 0;">
        PORTFOLIO DIRECT CHANNEL // ${escapeHtml(inquiryType)}
      </p>
      <h2 style="margin: 0 0 18px 0; font-size: 20px; color: #ffffff;">${escapeHtml(safeSubject)}</h2>
      <p style="margin: 0 0 6px 0; font-size: 14px; color: #d4d4d8;">
        <strong style="color: #ffffff;">From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})
      </p>
      <hr style="border: 0; border-top: 1px solid #27272a; margin: 18px 0;" />
      <pre style="white-space: pre-wrap; font-family: inherit; font-size: 14px; line-height: 1.65; color: #e4e4e7; margin: 0;">${escapeHtml(message)}</pre>
    </div>
  `.trim();

  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: fullSubject,
        text: textBody,
        html: htmlBody,
      }),
    });

    const data = (await upstream.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!upstream.ok) {
      res.status(502).json({
        ok: false,
        error: data.message || "Email provider rejected the request.",
      });
      return;
    }

    res.status(200).json({ ok: true, id: data.id ?? "sent" });
  } catch {
    res.status(502).json({
      ok: false,
      error: "Failed to reach email delivery service.",
    });
  }
}
