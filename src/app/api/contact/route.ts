import { NextResponse } from "next/server";
export const runtime = 'edge';
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message, organization } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    const data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>", // replace later with your domain
      to: "chandracsse@gmail.com",
      subject: `Message to SprinDev from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5">
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Organization:</strong> ${organization || "N/A"}</p>
          <hr />
          <p>${message}</p>
        </div>
      `,
    });

    if (data && typeof data === "object" && "error" in data && data.error) {
      console.error("Resend API error", data.error);
      return NextResponse.json(
        {
          success: false,
          error: data.error.message || "Email failed to send",
          details: data.error,
        },
        { status: data.error.statusCode || 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Email failed to send" },
      { status: 500 }
    );
  }
}