import { sendAfricaTalkingSms } from "@/lib/integrations/africastalking";
import { NextResponse } from "next/server";

type SmsRequest = {
  to: string;
  message: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as SmsRequest;

  if (!body.to || !body.message) {
    return NextResponse.json(
      { error: "to and message are required" },
      { status: 400 },
    );
  }

  const result = await sendAfricaTalkingSms(body);
  return NextResponse.json({ result });
}
