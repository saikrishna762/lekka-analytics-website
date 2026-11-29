import type { Env } from "./cors";
import type { EnquiryInput } from "./validate";

export interface EmailDeliveryResult {
  sent: boolean;
  provider?: "resend" | "webhook";
  error?: string;
}

const DEFAULT_TO_EMAIL = "info@lekkaanalytics.com";
const DEFAULT_FROM_EMAIL = "Lekka Analytics <notifications@lekkaanalytics.com>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailBodies(enquiry: EnquiryInput, enquiryId?: string) {
  const ref = enquiryId || "Pending";
  const subject = `New Lekka Analytics Enquiry [${ref.slice(0, 8)}] — ${enquiry.name}`;

  const textLines = [
    "New Project Enquiry — Lekka Analytics",
    "=====================================",
    `Reference ID: ${ref}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Contact Number: ${enquiry.phone || "Not provided"}`,
    `Company: ${enquiry.company || "Not provided"}`,
    `Business Stage: ${enquiry.businessType || "Not specified"}`,
    `Service Interest: ${enquiry.serviceInterest || "Not specified"}`,
    `Source: ${enquiry.source}`,
    "",
    "Requirements:",
    enquiry.requirements,
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 10px;">
      <h2 style="margin: 0 0 8px; color: #0c1f2c;">New Enquiry Received</h2>
      <p style="margin: 0 0 18px; color: #475569; font-size: 14px;">
        Reference ID: <strong style="color: #047857;">${escapeHtml(ref)}</strong>
      </p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #64748b; width: 150px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Contact Number</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.phone || "Not provided")}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Company</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.company || "Not provided")}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Business Stage</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.businessType || "Not specified")}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Service Interest</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.serviceInterest || "Not specified")}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;"><strong>Source</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.source)}</td></tr>
      </table>
      <div style="margin-top: 18px; padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
        <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; text-transform: uppercase; color: #475569;">Requirements</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.5; font-size: 14px;">${escapeHtml(enquiry.requirements)}</p>
      </div>
    </div>
  `;

  return { subject, text: textLines.join("\n"), html };
}

export async function sendEnquiryNotificationEmail(
  env: Env,
  enquiry: EnquiryInput,
  enquiryId?: string
): Promise<EmailDeliveryResult> {
  const toEmail = env.ENQUIRY_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = env.ENQUIRY_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const resendKey = env.RESEND_API_KEY?.trim();
  const webhookUrl = env.ENQUIRY_WEBHOOK_URL?.trim();

  const { subject, text, html } = buildEmailBodies(enquiry, enquiryId);

  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: enquiry.email,
          subject,
          text,
          html,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text().catch(() => "Unknown Resend error");
        console.error("Resend email delivery failed:", response.status, errBody);
        return { sent: false, provider: "resend", error: `HTTP ${response.status}` };
      }

      return { sent: true, provider: "resend" };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      console.error("Resend email exception:", msg);
      return { sent: false, provider: "resend", error: msg };
    }
  }

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: toEmail,
          subject,
          text,
          enquiryId,
          enquiry,
        }),
      });

      if (!response.ok) {
        return { sent: false, provider: "webhook", error: `HTTP ${response.status}` };
      }

      return { sent: true, provider: "webhook" };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      return { sent: false, provider: "webhook", error: msg };
    }
  }

  console.warn("Enquiry email skipped: configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL in Worker secrets.");
  return { sent: false, error: "EMAIL_PROVIDER_NOT_CONFIGURED" };
}
