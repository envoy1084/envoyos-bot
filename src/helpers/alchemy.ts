import type { AddressActivityWebhook } from "../types/alchemy";

export const validateAlchemySignature = async (
  request: Request<Env>,
  env: Env,
) => {
  const signature = request.headers.get("x-alchemy-signature");
  if (!signature) throw new Error("Missing x-alchemy-signature header");
  const rawBody = await request.text();
  const jsonBody = JSON.parse(rawBody) as AddressActivityWebhook;

  const encoder = new TextEncoder();

  const signingKey = (() => {
    if (jsonBody.event.network === "ETH_MAINNET")
      return env.ALCHEMY_ADDRESS_ETH_MAINNET_SIGNING_KEY;
    return "";
  })();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(signingKey),
    { hash: "SHA-256", name: "HMAC" },
    false,
    ["sign"],
  );

  const mac = await crypto.subtle.sign("HMAC", key, encoder.encode(rawBody));

  const digest = [...new Uint8Array(mac)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  // Constant-time comparison
  const isTimingSafe = crypto.subtle.timingSafeEqual(
    encoder.encode(digest),
    encoder.encode(signature),
  );

  if (!isTimingSafe) throw new Error("Signature verification failed");

  return jsonBody;
};
