import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const field = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = field(body?.name, 120).replace(/\s+/g, " ");
    const email = field(body?.email, 200);
    const service = field(body?.service, 200);
    const message = field(body?.message, 4000);

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Required fields missing." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    // Resend reports failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: "Abdullah Graphics <onboarding@resend.dev>",
      to: "m.abdullah@mayaiservices.com",
      replyTo: email,
      subject: `New brief from ${name}`,
      html: `
        <h2>New brief from abdullahgraphics.pro</h2>
        <p><strong>Name:</strong> ${escape(name)}</p>
        <p><strong>Email:</strong> ${escape(email)}</p>
        <p><strong>Batch:</strong> ${escape(service) || "Not specified"}</p>
        <p><strong>Message:</strong><br/>${escape(message).replace(/\n/g, "<br/>")}</p>
      `,
    });
    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
