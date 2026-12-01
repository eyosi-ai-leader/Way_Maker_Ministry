// src/app/api/contact/route.js
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, email, topic, message, hp_field } = await request.json();

    // honeypot: bots fill this hidden field, humans don't
    if (hp_field) {
      console.log("Contact form: honeypot triggered, email NOT sent");
      return NextResponse.json({ ok: true });
    }

    if (!name || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO_EMAIL } = process.env;

    if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
      console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is missing");
      return NextResponse.json({ error: "Email is not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    });

    const to = CONTACT_TO_EMAIL || GMAIL_USER;

    const info = await transporter.sendMail({
      from: `"Way Maker Website" <${GMAIL_USER}>`,
      to,
      replyTo: email,
      subject: `[${topic}] New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message || "(no message)"}`,
    });

    console.log("Contact form: email sent to", to, "| messageId:", info.messageId);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}