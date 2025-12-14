import type { RESTPostAPIWebhookWithTokenJSONBody } from "discord-api-types/v10";

type PostToDiscordProps = {
  message: RESTPostAPIWebhookWithTokenJSONBody;
  webhookUrl: string;
};

export const postToDiscord = async ({
  message,
  webhookUrl,
}: PostToDiscordProps) => {
  const response = await fetch(webhookUrl, {
    body: JSON.stringify(message),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to post to Discord");
  }
};
