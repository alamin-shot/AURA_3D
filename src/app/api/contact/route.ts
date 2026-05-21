import { type NextRequest, NextResponse } from "next/server";
import type { ContactFormData, ContactApiResponse } from "@/types";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(
  req: NextRequest,
): Promise<NextResponse<ContactApiResponse>> {
  try {
    const body = (await req.json()) as Partial<ContactFormData>;

    const { name, email, subject, message } = body;

    // — Validation —
    if (!name?.trim()) return errorResponse("Name is required", 400);
    if (!email?.trim()) return errorResponse("Email is required", 400);
    if (!isValidEmail(email))
      return errorResponse("Invalid email address", 400);
    if (!subject?.trim()) return errorResponse("Subject is required", 400);
    if (!message?.trim()) return errorResponse("Message is required", 400);
    if (message.length < 20) return errorResponse("Message too short", 400);

    // — Simulate sending (replace with Nodemailer / Resend / SendGrid) —
    console.log("[Contact API]", {
      name,
      email,
      subject,
      message: message.slice(0, 80),
    });

    // Optional: add rate limiting, CSRF check, honeypot, email sending here.

    return NextResponse.json(
      {
        success: true,
        message: "Message received. We'll be in touch shortly.",
      },
      { status: 200 },
    );
  } catch {
    return errorResponse("Internal server error. Please try again.", 500);
  }
}

function errorResponse(
  message: string,
  status: number,
): NextResponse<ContactApiResponse> {
  return NextResponse.json({ success: false, message }, { status });
}
