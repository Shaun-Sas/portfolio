import { NextRequest, NextResponse } from "next/server";

interface ContactBody {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string; // honeypot field
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactBody = await request.json();

    // Silently accept bot honeypot submissions
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivery: "accepted" });
    }

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const topic = body.topic?.trim() || "General Inquiry";
    const message = body.message?.trim() || "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please share a short message (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    // Optional Resend integration for production email delivery
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Portfolio · ${topic}] Message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Email delivery service returned an error. Please email directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivery: "resend",
        message: "Message sent straight to my inbox. I'll reply shortly!",
      });
    }

    // Optional Webhook integration (Discord / Slack / Zapier / Formspree)
    if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `**New Portfolio Inquiry (${topic})**\nFrom: ${name} <${email}>\n\n${message}`,
          name,
          email,
          topic,
          message,
        }),
      });

      return NextResponse.json({
        ok: true,
        delivery: "webhook",
        message: "Message delivered! Expect a reply soon.",
      });
    }

    // Default clean demo mode response when no external email provider is configured yet
    return NextResponse.json({
      ok: true,
      delivery: "preview",
      message:
        "Message received in preview mode! Add RESEND_API_KEY or CONTACT_WEBHOOK_URL in Vercel env vars for live inbox delivery.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
