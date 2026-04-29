type SmsPayload = {
  to: string;
  message: string;
};

export async function sendAfricaTalkingSms(payload: SmsPayload) {
  const username = process.env.AFRICASTALKING_USERNAME;
  const apiKey = process.env.AFRICASTALKING_API_KEY;

  if (!username || !apiKey) {
    return {
      provider: "africastalking",
      sent: false,
      reason: "Missing AFRICASTALKING credentials",
    };
  }

  // Stub response for local MVP until live provider wiring is completed.
  return {
    provider: "africastalking",
    sent: true,
    recipient: payload.to,
    preview: payload.message.slice(0, 80),
  };
}
