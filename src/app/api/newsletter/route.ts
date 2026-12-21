import { NextResponse } from "next/server";
import { subscribeEmail } from "@/server/repositories/newsletter.repo";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const { email } = await request.json().catch(() => ({ email: undefined }));
    if (typeof email !== "string" || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }
    const created = await subscribeEmail(email.toLowerCase());
    return NextResponse.json(
      { subscribed: true, alreadySubscribed: !created },
      { status: created ? 201 : 200 },
    );
  } catch (err) {
    console.error("POST /api/newsletter", err);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
