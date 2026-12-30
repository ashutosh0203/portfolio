import nodemailer from "nodemailer";
import { email } from "../../../components/data";
import {
  isContactEmail,
  validateContact,
  type ContactResult,
} from "../../../lib/contact";

const MAX_BODY_BYTES = 16_384;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, { count: number; expires: number }>();

function respond(
  result: ContactResult,
  status = 200,
  headers?: Record<string, string>,
) {
  return Response.json(result, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

class InvalidBody extends Error {
  constructor(public readonly status: number) {
    super("Invalid request body");
  }
}

async function readBody(request: Request): Promise<unknown> {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("application/json")
  )
    throw new InvalidBody(415);
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES)
    throw new InvalidBody(413);
  const reader = request.body?.getReader();
  if (!reader) throw new InvalidBody(400);
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new InvalidBody(413);
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function rateLimit(request: Request) {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(key);
  }
  const key = (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  ).slice(0, 128);
  const entry = attempts.get(key) ?? { count: 0, expires: now + WINDOW_MS };
  if (
    entry.count >= MAX_ATTEMPTS ||
    (attempts.size >= 1000 && !attempts.has(key))
  ) {
    return Math.max(1, Math.ceil((entry.expires - now) / 1000));
  }
  entry.count += 1;
  attempts.set(key, entry);
  return 0;
}

function mailConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const from = (process.env.SMTP_FROM || user)?.trim();
  const to = (process.env.CONTACT_TO_EMAIL || email).trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;
  if (
    !host ||
    !from ||
    !isContactEmail(from) ||
    !isContactEmail(to) ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    Boolean(user) !== Boolean(pass)
  )
    return null;
  return { host, port, secure, user, pass, from, to };
}

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await readBody(request);
  } catch (error) {
    const status = error instanceof InvalidBody ? error.status : 400;
    return respond(
      {
        ok: false,
        message:
          status === 413
            ? "Your message is too large. Please shorten it."
            : "The request could not be read. Please try again.",
      },
      status,
    );
  }

  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return respond(
      { ok: false, message: "Please enter your contact details." },
      400,
    );
  }
  if (
    "website" in input &&
    input.website !== "" &&
    input.website !== undefined
  ) {
    return respond(
      {
        ok: false,
        message: "This submission could not be accepted. Please try again.",
      },
      400,
    );
  }

  const { values, errors } = validateContact(input);
  if (Object.keys(errors).length) {
    return respond(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors: errors,
      },
      400,
    );
  }

  const config = mailConfig();
  if (!config) {
    return respond(
      {
        ok: false,
        message:
          "Email delivery is temporarily unavailable. Please use the email link instead.",
      },
      503,
    );
  }
  const retryAfter = rateLimit(request);
  if (retryAfter) {
    return respond(
      {
        ok: false,
        message:
          "Too many messages in a short time. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: !config.secure && Boolean(config.user),
      ...(config.user && config.pass
        ? { auth: { user: config.user, pass: config.pass } }
        : {}),
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const result = await transporter.sendMail({
      from: { name: "Portfolio contact", address: config.from },
      to: config.to,
      replyTo: { name: values.name, address: values.email },
      subject: `[Portfolio] ${values.subject}`,
      text: `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`,
    });
    if (!Array.isArray(result.accepted) || result.accepted.length === 0)
      throw new Error("No recipient accepted");
    return respond({
      ok: true,
      message: "Your message has been sent. Thank you for reaching out!",
    });
  } catch (error) {
    const code =
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      typeof error.code === "string"
        ? error.code
        : "SMTP_ERROR";
    console.error("Contact email delivery failed:", code);
    return respond(
      {
        ok: false,
        message:
          "Your message could not be sent. Your details are still here — please try again or use the email link.",
      },
      502,
    );
  }
}
