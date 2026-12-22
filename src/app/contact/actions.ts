"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry";
import { site } from "@/lib/site";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

// Basic per-server throttle. Add a CAPTCHA or a shared rate limiter if spam gets through.
const recent = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > 5;
}

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries([...formData].filter(([k, v]) => !k.startsWith("$") && typeof v === "string")) as Record<string, string>;
  const fail = (message: string, errors?: EnquiryState["errors"]): EnquiryState => ({ status: "error", message, errors, values });
  const success: EnquiryState = { status: "success", message: "Thank you. Your request has been sent and our team will contact you." };

  if (values.website) return success; // honeypot: only bots fill this hidden field

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) return fail("Please correct the highlighted fields.", z.flattenError(parsed.error).fieldErrors);

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail("Too many requests. Please try again in a few minutes.");

  const data = parsed.data;
  const text = Object.entries(data).map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, ENQUIRY_TO } = process.env;
  const unavailable = `We could not send your request. Please contact us by ${site.phone || "telephone"} or ${site.email || "email"} instead.`;

  if (!SMTP_HOST || !ENQUIRY_TO) {
    if (process.env.NODE_ENV === "production") {
      console.error("Enquiry not delivered: SMTP_HOST and ENQUIRY_TO must be set.");
      return fail(unavailable);
    }
    console.info(`[development only] enquiry not emailed:\n${text}`);
    return success;
  }

  const port = Number(SMTP_PORT || 587);
  const mail = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined });
  const from = SMTP_FROM || SMTP_USER || ENQUIRY_TO;

  try {
    await mail.sendMail({ from, to: ENQUIRY_TO, replyTo: data.email || undefined, subject: `Collection request: ${data.organisation} (${data.service})`, text });
  } catch (error) {
    console.error("Enquiry email failed", error);
    return fail(unavailable);
  }

  if (data.email) {
    // Fixed text only, so the form cannot be used to send custom messages to other people.
    await mail
      .sendMail({ from, to: data.email, subject: `We received your enquiry | ${site.name}`, text: `Thank you for contacting ${site.name}. We have received your waste collection enquiry and will be in touch.` })
      .catch((error) => console.error("Acknowledgement email failed", error));
  }
  return success;
}
