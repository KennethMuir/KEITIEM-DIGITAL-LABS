import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";

const MAX_BODY_BYTES = 16 * 1024;
const MIN_SUBMISSION_TIME_MS = 3000;
const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000;

const ALLOWED_SERVICES = new Set([
  "Advertise",
  "Web Design",
  "SaaS / E-Commerce",
  "SaaS Development",
  "E-commerce Development",
  "Website Care & Maintenance",
  "Digital Marketing & Media Buying",
  "CRM & Lead Management",
  "Content & Brand Management",
  "Business Automation & Integrations",
  "Digital Strategy & Advisory",
  "Christian non-profit Website Initiative",
  "Something else",
]);

const PRODUCTION_ORIGINS = new Set([
  "https://keitiemdigitallabs.com",
  "https://www.keitiemdigitallabs.com",
]);

const DEVELOPMENT_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3001",
]);

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");

  if (!origin || origin === "null") {
    return false;
  }

  try {
    const parsed = new URL(origin);

    if (parsed.origin !== origin) {
      return false;
    }

    if (PRODUCTION_ORIGINS.has(origin)) {
      return true;
    }

    return (
      process.env.NODE_ENV !== "production" &&
      DEVELOPMENT_ORIGINS.has(origin)
    );
  } catch {
    return false;
  }
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: NextRequest) {
  try {
    if (!isAllowedOrigin(request)) {
      return errorResponse("Request origin not allowed.", 403);
    }

    const contentType = request.headers.get("content-type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return errorResponse("A JSON request body is required.", 415);
    }

    const declaredLength = Number(request.headers.get("content-length") || 0);

    if (declaredLength > MAX_BODY_BYTES) {
      return errorResponse("The enquiry is too large.", 413);
    }

    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return errorResponse("The enquiry is too large.", 413);
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return errorResponse("Invalid request body.", 400);
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return errorResponse("Invalid request body.", 400);
    }

    const input = body as Record<string, unknown>;

    // Silently discard obvious automated submissions.
    if (clean(input.website)) {
      return NextResponse.json({ success: true });
    }

    const submittedAt = Number(input.formStartedAt);
    const now = Date.now();
    const elapsed = now - submittedAt;

    if (
      !Number.isSafeInteger(submittedAt) ||
      elapsed < MIN_SUBMISSION_TIME_MS ||
      elapsed > MAX_FORM_AGE_MS
    ) {
      return errorResponse(
        "Please refresh the form and try submitting your enquiry again.",
        400
      );
    }

    let rateLimit;

    try {
      rateLimit = await checkContactRateLimit(request, 5, 900);
    } catch (error) {
      console.error("Contact rate-limit protection unavailable:", {
        name: error instanceof Error ? error.name : "UnknownError",
      });

      return errorResponse(
        "The enquiry service is temporarily unavailable. Please try again shortly.",
        503
      );
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: "Too many enquiries have been submitted. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const name = clean(input.name);
    const email = clean(input.email);
    const service = clean(input.service);
    const message = clean(input.message);

    if (
      !name ||
      name.length > 100 ||
      !email ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !ALLOWED_SERVICES.has(service) ||
      !message ||
      message.length < 10 ||
      message.length > 5000
    ) {
      return errorResponse(
        "Please complete all fields with valid information.",
        400
      );
    }

    const {
      SMTP_HOST,
      SMTP_CONNECT_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      CONTACT_TO,
    } = process.env;

    const port = Number(SMTP_PORT);

    if (
      !SMTP_HOST ||
      !SMTP_PORT ||
      !Number.isInteger(port) ||
      port < 1 ||
      port > 65535 ||
      !SMTP_USER ||
      !SMTP_PASS ||
      !CONTACT_TO
    ) {
      return errorResponse(
        "The enquiry service is being configured. Please try again shortly.",
        503
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_CONNECT_HOST || SMTP_HOST,
      port,
      secure: port === 465,
      tls: {
        servername: SMTP_HOST,
        minVersion: "TLSv1.2",
      },
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
      connectionTimeout: 20000,
      greetingTimeout: 15000,
      socketTimeout: 30000,
    });

    await transporter.sendMail({
      from: `"KEITIEM DIGITAL LABS Website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Website enquiry: ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const smtpError = error instanceof Error
      ? error as Error & {
          code?: string;
          command?: string;
          responseCode?: number;
        }
      : null;

    console.error("Contact submission failed:", {
      name: smtpError?.name,
      code: smtpError?.code,
      command: smtpError?.command,
      responseCode: smtpError?.responseCode,
    });

    return NextResponse.json(
      { error: "We could not send your enquiry. Please try again later." },
      { status: 500 }
    );
  }
}
