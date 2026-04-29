export const appConfig = {
  appName: "StatApp",
  appDescription:
    "Founder + VC copilot for investor updates and startup viability scoring.",
  hasHuggingFaceToken: Boolean(process.env.HUGGINGFACE_API_TOKEN),
  hasAfricaTalkingCredentials:
    Boolean(process.env.AFRICASTALKING_USERNAME) &&
    Boolean(process.env.AFRICASTALKING_API_KEY),
  hasMpesaCredentials:
    Boolean(process.env.MPESA_CONSUMER_KEY) &&
    Boolean(process.env.MPESA_CONSUMER_SECRET) &&
    Boolean(process.env.MPESA_SHORTCODE) &&
    Boolean(process.env.MPESA_PASSKEY),
};

export const huggingFaceModel =
  process.env.HUGGINGFACE_MODEL_ID ?? "distilbert-base-uncased-finetuned-sst-2-english";
