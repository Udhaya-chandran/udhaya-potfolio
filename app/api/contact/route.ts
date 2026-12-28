import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (name.length < 2 || !emailPattern.test(email) || subject.length < 3 || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please provide valid name, email, subject, and message fields." },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json(
      {
        ok: false,
        fallback: "mailto",
        error: "SMTP is not configured on this server yet.",
      },
      { status: 503 }
    );
  }

  const smtpPort = Number(process.env.SMTP_PORT ?? "465");
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpPort === 465;
  const smtpFrom =
    process.env.SMTP_FROM ?? `"${PERSONAL_INFO.name}" <${smtpUser}>`;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? PERSONAL_INFO.email;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    // 1. Send inquiry to portfolio owner
    await transporter.sendMail({
      from: smtpFrom,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
          <h2 style="margin-bottom: 16px; color: #0f172a;">New Portfolio Contact Message</h2>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="line-height: 1.6; color: #334155;">${safeMessage}</p>
        </div>
      `,
    });

    // 2. Send automatic confirmation response to sender
    await transporter.sendMail({
      from: smtpFrom,
      to: email,
      replyTo: toEmail,
      subject: `Thanks for reaching out, ${name}!`,
      text: `Hi ${name},\n\nThank you for contacting me through my portfolio. I have received your message regarding "${subject}" and will review it and get back to you soon.\n\nBest regards,\n${PERSONAL_INFO.name}\n${PERSONAL_INFO.role}\n${PERSONAL_INFO.email}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
          <h2 style="margin-bottom: 12px; color: #0f172a;">Thanks for reaching out, ${safeName}!</h2>
          <p style="line-height: 1.6; color: #334155;">
            I have received your message regarding <strong>${safeSubject}</strong>. Thank you for getting in touch—I will review your note and respond as soon as possible.
          </p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="margin: 0; font-size: 14px; font-weight: 600; color: #0f172a;">${PERSONAL_INFO.name}</p>
          <p style="margin: 4px 0 0; font-size: 13px; color: #475569;">${PERSONAL_INFO.role}</p>
          <p style="margin: 4px 0 0; font-size: 13px; color: #2563eb;">${PERSONAL_INFO.email}</p>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Your message has been sent! A confirmation email has also been sent to your inbox.",
    });
  } catch (err) {
    console.error("SMTP contact error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Failed to send email via SMTP. Please try again or email me directly.",
      },
      { status: 500 }
    );
  }
}

