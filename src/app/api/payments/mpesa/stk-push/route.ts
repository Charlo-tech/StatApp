import { initiateMpesaStkPush } from "@/lib/integrations/mpesa";
import { NextResponse } from "next/server";

type MpesaRequest = {
  phoneNumber: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as MpesaRequest;

  if (!body.phoneNumber || !body.amount) {
    return NextResponse.json(
      { error: "phoneNumber and amount are required" },
      { status: 400 },
    );
  }

  const result = await initiateMpesaStkPush({
    phoneNumber: body.phoneNumber,
    amount: body.amount,
    accountReference: body.accountReference ?? "StatApp",
    transactionDesc: body.transactionDesc ?? "Subscription",
  });

  return NextResponse.json({ result });
}
