import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  serviceLabel?: string;
  operationType?: string;
  origin?: string;
  destination?: string;
  cargoDetails?: string;
  website?: string; // Honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resolveServiceLabel(slug?: string, providedLabel?: string): string {
  if (slug) {
    const core = siteConfig.services.find((s) => s.slug === slug);
    if (core) return core.title;
    const project = siteConfig.projectServices.find((p) => p.slug === slug);
    if (project) return project.title;
  }
  return providedLabel?.trim() || slug?.trim() || "Operación logística";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Quietly ignore bot submissions that fill the hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const fullName = body.fullName?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const operationType = body.operationType?.trim() ?? "";
    const origin = body.origin?.trim() ?? "";
    const destination = body.destination?.trim() ?? "";
    const cargoDetails = body.cargoDetails?.trim() ?? "";
    const serviceLabel = resolveServiceLabel(body.service, body.serviceLabel);

    if (!fullName || !email || !phone || !cargoDetails) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Por favor completa los campos obligatorios (nombre, correo, teléfono y detalles de la carga).",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "El servicio de correo no está configurado en el servidor. Contáctanos directamente por WhatsApp o correo.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL ||
      "Grupo Kairos Web <notifications@indevasa.com>";
    const toAddress = siteConfig.contact.email;

    const subject = `Nueva cotización: ${serviceLabel} — ${company || fullName}`;

    const textLines = [
      `Nueva solicitud de cotización desde ${siteConfig.domain}`,
      "",
      `Nombre: ${fullName}`,
      company ? `Empresa: ${company}` : null,
      `Correo: ${email}`,
      `Teléfono / WhatsApp: ${phone}`,
      `Servicio requerido: ${serviceLabel}`,
      operationType ? `Tipo de operación: ${operationType}` : null,
      origin ? `Origen: ${origin}` : null,
      destination ? `Destino: ${destination}` : null,
      "",
      "Detalles de la carga:",
      cargoDetails,
    ].filter((line): line is string => line !== null);

    const rows: Array<[string, string]> = [
      ["Nombre completo", fullName],
      ...(company ? ([["Empresa", company]] as Array<[string, string]>) : []),
      ["Correo electrónico", email],
      ["Teléfono / WhatsApp", phone],
      ["Servicio requerido", serviceLabel],
      ...(operationType
        ? ([["Tipo de operación", operationType]] as Array<[string, string]>)
        : []),
      ...(origin ? ([["Origen", origin]] as Array<[string, string]>) : []),
      ...(destination
        ? ([["Destino", destination]] as Array<[string, string]>)
        : []),
    ];

    const tableRowsHtml = rows
      .map(
        ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:600;color:#475569;text-transform:uppercase;letter-spacing:0.05em;width:38%;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f272d;vertical-align:top;">
            ${escapeHtml(value)}
          </td>
        </tr>`
      )
      .join("");

    const html = `
      <div style="background-color:#f4f5f6;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e5e7eb;">
          <div style="background-color:#20282e;padding:24px 28px;border-bottom:3px solid #c4161c;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#cbd5e1;">
              ${escapeHtml(siteConfig.name)} · Solicitud Web
            </p>
            <h1 style="margin:8px 0 0;font-size:20px;font-weight:800;color:#ffffff;line-height:1.25;">
              Nueva solicitud de cotización
            </h1>
          </div>

          <div style="padding:24px 28px;">
            <table style="width:100%;border-collapse:collapse;border-top:1px solid #e5e7eb;">
              ${tableRowsHtml}
            </table>

            <div style="margin-top:20px;padding:16px;background-color:#f4f5f6;border-left:3px solid #c4161c;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#c4161c;">
                Detalles de la carga
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#1f272d;white-space:pre-wrap;">${escapeHtml(cargoDetails)}</p>
            </div>

            <p style="margin:20px 0 0;font-size:12px;color:#64748b;">
              Puedes responder directamente a este correo para contactar a <strong>${escapeHtml(fullName)}</strong> (${escapeHtml(email)}).
            </p>
          </div>
        </div>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject,
      text: textLines.join("\n"),
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "No pudimos enviar tu solicitud en este momento. Intenta de nuevo o escríbenos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Ocurrió un error al procesar tu solicitud. Intenta nuevamente o contáctanos por WhatsApp.",
      },
      { status: 500 }
    );
  }
}
