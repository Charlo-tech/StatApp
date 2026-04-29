type StkPushPayload = {
  phoneNumber: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
};

export async function initiateMpesaStkPush(payload: StkPushPayload) {
  const consumerKey = process.env.MPESA_CONSUMER_KEY;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
  const shortCode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;

  if (!consumerKey || !consumerSecret || !shortCode || !passkey) {
    return {
      provider: "mpesa",
      accepted: false,
      reason: "Missing M-Pesa credentials",
    };
  }

  // Stub response for local MVP; replace with Daraja STK push call.
  return {
    provider: "mpesa",
    accepted: true,
    checkoutRequestId: `mock-${crypto.randomUUID()}`,
    amount: payload.amount,
    phoneNumber: payload.phoneNumber,
  };
}
