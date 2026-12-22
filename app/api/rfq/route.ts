import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { Resend } from "resend";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB per file
const MAX_FILES = 5;
const MAX_TOTAL_SIZE = 25 * 1024 * 1024; // 25 MB total
const ALLOWED_EXT = [
  "pdf", "step", "stp", "stl", "dwg", "dxf", "iges", "igs",
  "zip", "7z", "rar",
  "png", "jpg", "jpeg", "webp",
];

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function row(label: string, value: string) {
  if (!value) return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td><td style="padding:6px 0;font-size:14px;">${escapeHtml(value)}</td></tr>`;
}

export async function POST(request: Request) {
  // Preferred: our own mail server (SMTP_URL, same account as supplier.moh.si).
  // Resend stays as a fallback for older setups.
  const smtpUrl = process.env.SMTP_URL;
  const apiKey = process.env.RESEND_API_KEY;
  if (!smtpUrl && !apiKey) {
    return NextResponse.json(
      { error: "Email service ni nastavljen. Pošljite povpraševanje neposredno na info@moh.si." },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Napaka pri branju obrazca." }, { status: 400 });
  }

  // Honeypot — bots fill this; humans don't see it
  const honeypot = (formData.get("website") as string | null) ?? "";
  if (honeypot.trim() !== "") {
    return NextResponse.json({ ok: true }); // silently accept, don't actually send
  }

  const name = ((formData.get("name") as string | null) ?? "").trim();
  const company = ((formData.get("company") as string | null) ?? "").trim();
  const email = ((formData.get("email") as string | null) ?? "").trim();
  const phone = ((formData.get("phone") as string | null) ?? "").trim();
  const quantity = ((formData.get("quantity") as string | null) ?? "").trim();
  const material = ((formData.get("material") as string | null) ?? "").trim();
  const message = ((formData.get("message") as string | null) ?? "").trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Vnesite veljaven email naslov." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: "Opišite vaše povpraševanje (vsaj 10 znakov)." },
      { status: 400 }
    );
  }

  const fileEntries = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (fileEntries.length > MAX_FILES) {
    return NextResponse.json(
      { error: `Preveč datotek. Maks. ${MAX_FILES}.` },
      { status: 400 }
    );
  }

  let totalBytes = 0;
  const attachments: { filename: string; content: Buffer }[] = [];
  for (const file of fileEntries) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXT.includes(ext)) {
      return NextResponse.json(
        { error: `Nedovoljena vrsta datoteke: .${ext}. Dovoljene: ${ALLOWED_EXT.join(", ")}.` },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `Datoteka ${file.name} je prevelika (maks. 10 MB).` },
        { status: 400 }
      );
    }
    totalBytes += file.size;
    if (totalBytes > MAX_TOTAL_SIZE) {
      return NextResponse.json(
        { error: "Skupna velikost prilog presega 25 MB." },
        { status: 400 }
      );
    }
    const buf = Buffer.from(await file.arrayBuffer());
    attachments.push({ filename: file.name, content: buf });
  }

  const subject = `RFQ — ${company || name || email}`;
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#0f172a;max-width:640px;">
      <h2 style="margin:0 0 16px;font-size:18px;">Novo povpraševanje (RFQ)</h2>
      <table style="border-collapse:collapse;width:100%;">
        ${row("Ime", name)}
        ${row("Podjetje", company)}
        ${row("Email", email)}
        ${row("Telefon", phone)}
        ${row("Letna količina", quantity)}
        ${row("Material", material)}
      </table>
      <h3 style="margin:24px 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;">Opis</h3>
      <p style="white-space:pre-wrap;line-height:1.55;margin:0;font-size:14px;">${escapeHtml(message)}</p>
      ${attachments.length > 0
        ? `<p style="margin:24px 0 0;font-size:13px;color:#64748b;">Priloge: ${attachments.length} ${attachments.length === 1 ? "datoteka" : "datotek"} (${(totalBytes / 1024 / 1024).toFixed(1)} MB)</p>`
        : ""}
    </div>
  `;
  const text = [
    "Novo povpraševanje (RFQ)",
    "",
    name && `Ime: ${name}`,
    company && `Podjetje: ${company}`,
    `Email: ${email}`,
    phone && `Telefon: ${phone}`,
    quantity && `Letna količina: ${quantity}`,
    material && `Material: ${material}`,
    "",
    "Opis:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const to = process.env.RFQ_TO || process.env.RESEND_TO || "info@moh.si";

  if (smtpUrl) {
    try {
      const transport = nodemailer.createTransport(smtpUrl);
      await transport.sendMail({
        from: process.env.RFQ_FROM || "moh.si povpraševanje <suppliers@moh.si>",
        to,
        replyTo: email,
        subject,
        html,
        text,
        attachments,
      });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("RFQ SMTP send failed:", err);
      return NextResponse.json(
        { error: "Pošiljanje ni uspelo. Poskusite kasneje ali pišite na info@moh.si." },
        { status: 502 }
      );
    }
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM || "RFQ <onboarding@resend.dev>";

  try {
    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject,
      html,
      text,
      attachments,
    });
    if (result.error) {
      console.error("Resend error:", result.error);
      return NextResponse.json(
        { error: "Pošiljanje ni uspelo. Poskusite kasneje ali pišite na info@moh.si." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("RFQ send failed:", err);
    return NextResponse.json(
      { error: "Pošiljanje ni uspelo. Poskusite kasneje ali pišite na info@moh.si." },
      { status: 500 }
    );
  }
}
