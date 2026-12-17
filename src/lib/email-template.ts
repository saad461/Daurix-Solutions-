import { siteConfig } from "./site-config";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

interface ContactEmailInput {
  name: string;
  email: string;
  company: string;
  phone: string;
  projectType: string;
  replyMethod: string;
  source: string;
  message: string;
}

export function buildContactEmailHtml(data: ContactEmailInput): string {
  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone || "Not provided"],
    ["Business", data.company || "Not provided"],
    ["Project Type", data.projectType || "Not specified"],
    ["Preferred Reply", data.replyMethod || "Email"],
    ["Source", data.source || "Not specified"],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#475569;width:150px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:13px;color:#0F172A;vertical-align:top;">
            ${
              label === "Email"
                ? `<a href="mailto:${encodeURIComponent(stripHeaderNewlines(val))}" style="color:#0F172A;text-decoration:underline;">${escapeHtml(val)}</a>`
                : escapeHtml(val)
            }
          </td>
        </tr>`
    )
    .join("");

  const formattedMessage = escapeHtml(data.message).replace(/\n/g, "<br />");
  const safeReplyHref = `mailto:${encodeURIComponent(
    stripHeaderNewlines(data.email)
  )}?subject=${encodeURIComponent(
    `Re: Your project inquiry — ${siteConfig.name}`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background-color:#0F172A;padding:22px 24px;color:#FFFFFF;">
          <p style="margin:0 0 4px 0;font-size:11px;color:#CBD5E1;letter-spacing:0.04em;">${escapeHtml(siteConfig.name)}</p>
          <h1 style="margin:0;font-size:20px;font-weight:700;line-height:1.3;">New Project Inquiry</h1>
          <p style="margin:6px 0 0 0;font-size:13px;color:#E2E8F0;">
            From ${escapeHtml(data.name)} · ${escapeHtml(data.projectType || "General Inquiry")}
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px 8px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E2E8F0;border-radius:8px;border-collapse:separate;overflow:hidden;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 20px 24px;">
          <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;color:#475569;">Project Brief</p>
          <div style="background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#0F172A;">
            ${formattedMessage}
          </div>
          <div style="margin-top:20px;">
            <a href="${safeReplyHref}" style="display:inline-block;background-color:#0F172A;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:11px 18px;border-radius:8px;">
              Reply to ${escapeHtml(data.name)}
            </a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:11px;color:#64748B;">
          Sent from the ${escapeHtml(siteConfig.name)} website contact form.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildChecklistEmailHtml(email: string): string {
  const safeReplyHref = `mailto:${encodeURIComponent(
    stripHeaderNewlines(email)
  )}?subject=${encodeURIComponent(
    `Website & MVP Launch Checklist — ${siteConfig.name}`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;margin:0 auto;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background-color:#1E293B;padding:20px 24px;color:#FFFFFF;">
          <p style="margin:0 0 4px 0;font-size:11px;color:#CBD5E1;">${escapeHtml(siteConfig.name)}</p>
          <h1 style="margin:0;font-size:18px;font-weight:700;">Launch Checklist Opened</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 24px;">
          <p style="margin:0 0 12px 0;font-size:14px;line-height:1.5;color:#334155;">
            A visitor opened the <strong>Website &amp; MVP Launch Checklist</strong> on your Services page.
          </p>
          <div style="background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:14px;font-size:14px;color:#0F172A;">
            <strong>Email:</strong>
            <a href="mailto:${encodeURIComponent(stripHeaderNewlines(email))}" style="color:#0F172A;text-decoration:underline;">
              ${escapeHtml(email)}
            </a>
          </div>
          <div style="margin-top:18px;">
            <a href="${safeReplyHref}" style="display:inline-block;background-color:#0F172A;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:10px 16px;border-radius:8px;">
              Send a Quick Follow-Up
            </a>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
