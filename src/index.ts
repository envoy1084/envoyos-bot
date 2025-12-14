import {
  getRequestType,
  getWebhookUrl,
  validateAlchemySignature,
} from "./helpers";
import { postToDiscord } from "./helpers/discord";
import { buildAlertsMessage } from "./modules";

export default {
  async fetch(request, env): Promise<Response> {
    const type = getRequestType(request);

    if (type === "ALCHEMY_ADDRESS_WEBHOOK") {
      const body = await validateAlchemySignature(request, env);
      const message = await buildAlertsMessage(body);
      await postToDiscord({
        message,
        webhookUrl: getWebhookUrl(type, env),
      });
    }

    return Response.json({ success: true });
  },
} satisfies ExportedHandler<Env>;
