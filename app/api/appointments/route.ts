import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/booking";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please review the appointment details and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { service, date, time } = parsed.data;
  console.info("Appointment request received", { service, date, time });

  // TODO: Integrate a consent-aware email, WhatsApp, or Google Sheets notification provider.
  return NextResponse.json({ received: true }, { status: 201 });
}
