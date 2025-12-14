import type { RequestType } from "../types";

export const getRequestType = (request: Request) => {
  let type: RequestType = "GENERIC";

  if (request.headers.has("x-alchemy-signature")) {
    type = "ALCHEMY_ADDRESS_WEBHOOK";
  }

  return type;
};

export * from "./alchemy";

export const getWebhookUrl = (type: RequestType, env: Env) => {
  if (type === "ALCHEMY_ADDRESS_WEBHOOK") {
    return env.ADDRESS_ALERTS_WEBHOOK_URL;
  }

  return "";
};
