import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);
const CONTACT_EMAIL = import.meta.env.CONTACT_EMAIL || "hola@mariaserrano.tech";

type ApiLang = "es" | "en";

const MESSAGES: Record<ApiLang, { [key: string]: string }> = {
  es: {
    honeypotSuccess: "¡Mensaje enviado! Te respondo tan pronto pueda.",
    rateLimited: "Demasiados intentos. Espera un momento.",
    missingFields: "Todos los campos son obligatorios.",
    tooLong: "Algunos campos superan la longitud permitida.",
    invalidEmail: "Email inválido.",
    sendError: "Error al enviar el mensaje. Intenta de nuevo.",
    unexpected: "Error inesperado. Intenta de nuevo más tarde.",
    success: "¡Mensaje enviado! Te respondo tan pronto pueda.",
    subject: `Nuevo mensaje de {name} — mariaserrano.tech`,
    emailText: `Nombre: {name}\nEmail: {email}\n\nMensaje:\n{message}`,
  },
  en: {
    honeypotSuccess: "Message sent! I will get back to you as soon as possible.",
    rateLimited: "Too many attempts. Please wait a moment.",
    missingFields: "All fields are required.",
    tooLong: "Some fields exceed the allowed length.",
    invalidEmail: "Invalid email.",
    sendError: "Error sending the message. Please try again.",
    unexpected: "Unexpected error. Please try again later.",
    success: "Message sent! I will get back to you as soon as possible.",
    subject: `New message from {name} — mariaserrano.tech`,
    emailText: `Name: {name}\nEmail: {email}\n\nMessage:\n{message}`,
  },
};

function parseLang(value: string | null): ApiLang {
  return value === "en" ? "en" : "es";
}

// Simple in-memory rate limiting (per Vercel instance).
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const timestamps = (rateBuckets.get(key) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return false;
}

export const POST: APIRoute = async ({ request }) => {
  let msgs = MESSAGES.es;
  try {
    const formData = await request.formData();
    msgs = MESSAGES[parseLang(String(formData.get("lang") ?? ""))];
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();

    // Honeypot: bots fill the hidden field. Pretend success without sending.
    if (website) {
      return new Response(
        JSON.stringify({
          success: true,
          message: msgs.honeypotSuccess,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    // Rate limit by client IP (Vercel sets x-forwarded-for).
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({ error: msgs.rateLimited }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: msgs.missingFields }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (name.length > 100 || email.length > 254 || message.length > 1000) {
      return new Response(
        JSON.stringify({ error: msgs.tooLong }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: msgs.invalidEmail }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const escapeHtml = (value: string) =>
      value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

    const subject = msgs.subject.replace("{name}", name);
    const text = msgs.emailText
      .replace("{name}", name)
      .replace("{email}", email)
      .replace("{message}", message);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const { error } = await resend.emails.send({
      from: "Portafolio <web@mariaserrano.tech>",
      to: CONTACT_EMAIL,
      replyTo: email,
      subject,
      text,
      html: `
        <!DOCTYPE html>
        <html lang="es">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
          <title>Nuevo mensaje — mariaserrano.tech</title>
        </head>
        <body style="margin:0;padding:0;background-color:#f5f3ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#f5f3ff;padding:40px 16px;">
            <tr>
              <td align="center">
                <table width="560" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(139,92,246,0.10);">

                  <!-- Header -->
                  <tr>
                    <td style="background:linear-gradient(135deg,#BE185D 0%,#FDA4AF 100%);padding:36px 40px 32px;">
                      <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:#ddd6fe;text-transform:uppercase;letter-spacing:0.12em;">mariaserrano.tech</p>
                      <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#ffffff;line-height:1.2;letter-spacing:-0.02em;">
                        Hola, Maria 👋
                      </h1>
                      <p style="margin:0;font-size:14px;color:#ede9fe;line-height:1.5;">
                        Alguien dejó un mensaje en tu portafolio. Respóndelo mientras está fresco.
                      </p>
                    </td>
                  </tr>

                  <!-- Divider accent -->
                  <tr>
                    <td style="padding:0;">
                      <div style="height:3px;background:linear-gradient(90deg,#BE185D,#FDA4AF,transparent);"></div>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding:36px 40px 28px;">

                      <!-- Sender info -->
                      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-bottom:28px;">
                        <tr>
                          <td style="padding-bottom:20px;border-bottom:1px solid #f3f4f6;">
                            <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#BE185D;text-transform:uppercase;letter-spacing:0.1em;">Nombre</p>
                            <p style="margin:0;font-size:16px;font-weight:600;color:#111827;">${safeName}</p>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-top:20px;">
                            <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#BE185D;text-transform:uppercase;letter-spacing:0.1em;">Email</p>
                            <a href="mailto:${safeEmail}" style="font-size:16px;color:#BE185D;text-decoration:none;font-weight:500;">${safeEmail}</a>
                          </td>
                        </tr>
                      </table>

                      <!-- Message block -->
                      <p style="margin:0 0 10px;font-size:10px;font-weight:700;color:#BE185D;text-transform:uppercase;letter-spacing:0.1em;">Mensaje</p>
                      <div style="border-left:3px solid #FDA4AF;background:#FFF1F2;border-radius:0 8px 8px 0;padding:18px 20px;">
                        <p style="margin:0;font-size:14px;color:#374151;line-height:1.7;white-space:pre-wrap;">${safeMessage}</p>
                      </div>

                      <!-- CTA -->
                      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:32px;">
                        <tr>
                          <td align="center">
                            <a href="mailto:${safeEmail}?subject=Re: Tu mensaje en mariaserrano.tech"
                               style="display:inline-block;background:#BE185D;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:13px 32px;border-radius:8px;letter-spacing:0.01em;">
                              Responder a ${safeName}
                            </a>
                          </td>
                        </tr>
                      </table>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background:#FFF1F2;border-top:1px solid #ede9fe;padding:20px 40px;">
                      <p style="margin:0;font-size:12px;color:#FDA4AF;text-align:center;line-height:1.5;">
                        Enviado desde el formulario de contacto de
                        <a href="https://mariaserrano.tech" style="color:#BE185D;text-decoration:none;font-weight:600;">mariaserrano.tech</a>
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return new Response(
        JSON.stringify({ error: msgs.sendError }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: msgs.success }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return new Response(
      JSON.stringify({ error: msgs.unexpected }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
